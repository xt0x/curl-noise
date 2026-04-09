import type { Potential3, SharpFeatureDistance3, SignedDistance3, Vec3 } from "../core/types";
import { ramp } from "./ramp";
import { dot3, normalize3 } from "../math/vec3";

export function constrainPotential3(
  psi: Potential3,
  sdf: SignedDistance3,
  sharp: SharpFeatureDistance3 | undefined,
  d0: number,
): Potential3 {
  return (p, t) => {
    const d = sdf.distance(p);

    if (sharp && sharp.distanceToSharpFeature(p) < d0) {
      const scale = ramp(d / d0);
      const v = psi(p, t);
      return { x: scale * v.x, y: scale * v.y, z: scale * v.z };
    }

    const alpha = Math.abs(ramp(d / d0));
    const v = psi(p, t);
    const n = normalize3(sdf.gradient(p));
    const ndotv = dot3(n, v);
    const vn: Vec3 = { x: n.x * ndotv, y: n.y * ndotv, z: n.z * ndotv };

    return {
      x: alpha * v.x + (1 - alpha) * vn.x,
      y: alpha * v.y + (1 - alpha) * vn.y,
      z: alpha * v.z + (1 - alpha) * vn.z,
    };
  };
}
