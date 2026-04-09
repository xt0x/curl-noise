import type { Potential3, Vec3 } from "../core/types";
import { dot3, length3, sub3 } from "../math/vec3";

export type VortexFalloff = (rNormalized: number) => number;

export function vortexParticlePotential3(
  center: Vec3,
  radius: number,
  omega: Vec3,
  falloff: VortexFalloff,
): Potential3 {
  return (p) => {
    const r = sub3(p, center);
    const dist = length3(r);
    const normalized = radius === 0 ? 0 : dist / radius;
    const scale = (radius * radius - dot3(r, r)) / 2;
    const weight = falloff(normalized);
    return {
      x: weight * scale * omega.x,
      y: weight * scale * omega.y,
      z: weight * scale * omega.z,
    };
  };
}
