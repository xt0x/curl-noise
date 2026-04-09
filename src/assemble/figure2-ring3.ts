import type { Potential3, SharpFeatureDistance3, SignedDistance3, Vec3 } from "../core/types";
import { constrainPotential3 } from "../boundary/constrain3";
import { clamp } from "../math/numeric";
import { dot3, length3, normalize3, scale3, sub3 } from "../math/vec3";
import type { Noise4 } from "../noise/types";
import { PERLIN4_OFFSETS } from "../core/spec-constants";

export interface Figure2Octave {
  amplitude: number;
  lengthScale: number;
}

export interface WakeMask3 {
  origin: Vec3;
  direction: Vec3;
  length: number;
  radius: number;
  tail: number;
}

export interface Figure2RingConfig {
  noise: Noise4;
  sdf: SignedDistance3;
  sharp?: SharpFeatureDistance3;
  octaves: Figure2Octave[];
  ringPotential: Potential3;
  dL: number;
  wakeMask: WakeMask3;
}

export function figure2RingPotential3(config: Figure2RingConfig): Potential3 {
  const direction = normalize3(config.wakeMask.direction);
  const turbulence = config.octaves.map((octave) =>
    constrainPotential3(
      octavePotential(config.noise, octave),
      config.sdf,
      config.sharp,
      octave.lengthScale,
    ),
  );
  const ringConstrained = constrainPotential3(config.ringPotential, config.sdf, config.sharp, config.dL);

  return (p, t) => {
    const a = wakeMaskAmplitude(p, config.wakeMask, direction);
    const sum = sumPotential3(turbulence, p, t);
    const base = ringConstrained(p, t);
    return {
      x: a * sum.x + base.x,
      y: a * sum.y + base.y,
      z: a * sum.z + base.z,
    };
  };
}

function octavePotential(noise: Noise4, octave: Figure2Octave): Potential3 {
  return (p, t) => {
    const inv = octave.lengthScale === 0 ? 0 : 1 / octave.lengthScale;
    const qx = p.x * inv;
    const qy = p.y * inv;
    const qz = p.z * inv;
    const qw = t * inv;
    const base = (o: { x: number; y: number; z: number; w: number }) =>
      noise.sample(qx + o.x, qy + o.y, qz + o.z, qw + o.w);
    return {
      x: octave.amplitude * base(PERLIN4_OFFSETS[0]),
      y: octave.amplitude * base(PERLIN4_OFFSETS[1]),
      z: octave.amplitude * base(PERLIN4_OFFSETS[2]),
    };
  };
}

function sumPotential3(potentials: Potential3[], p: Vec3, t: number): Vec3 {
  return potentials.reduce(
    (acc, psi) => {
      const v = psi(p, t);
      return { x: acc.x + v.x, y: acc.y + v.y, z: acc.z + v.z };
    },
    { x: 0, y: 0, z: 0 },
  );
}

function wakeMaskAmplitude(p: Vec3, mask: WakeMask3, direction: Vec3): number {
  const dx = sub3(p, mask.origin);
  const u = dot3(dx, direction);
  const radial = sub3(dx, scale3(direction, u));
  const r = length3(radial);

  const longTerm = smoothstep01(clamp(divSafe(u, mask.length), 0, 1));
  const tailTerm = 1 - smoothstep01(clamp(divSafe(u - mask.length, mask.tail), 0, 1));
  const radialTerm = smoothstep01(clamp(1 - divSafe(r, mask.radius), 0, 1));

  return longTerm * tailTerm * radialTerm;
}

function smoothstep01(s: number): number {
  return s * s * (3 - 2 * s);
}

function divSafe(value: number, denom: number): number {
  if (denom === 0) {
    return 0;
  }
  return value / denom;
}
