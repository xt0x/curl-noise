import type { Potential3, Vec3 } from "../core/types";
import { dot3, length3, sub3 } from "../math/vec3";
import type { VortexFalloff } from "./vortex-particle3";

export type CurveClosest3 = (p: Vec3) => { point: Vec3; tangent: Vec3 };

export function vortexCurvePotential3(
  radius: number,
  closest: CurveClosest3,
  falloff: VortexFalloff,
): Potential3 {
  return (p) => {
    const sample = closest(p);
    const r = sub3(p, sample.point);
    const dist = length3(r);
    const normalized = radius === 0 ? 0 : dist / radius;
    const scale = (radius * radius - dot3(r, r)) / 2;
    const weight = falloff(normalized);
    return {
      x: weight * scale * sample.tangent.x,
      y: weight * scale * sample.tangent.y,
      z: weight * scale * sample.tangent.z,
    };
  };
}
