import type { Potential3, Vec3 } from "../core/types";
import { cross3, dot3, sub3 } from "../math/vec3";

export function rigidPotential3(velocity: Vec3, omega: Vec3, center: Vec3, radius: number): Potential3 {
  return (p) => {
    const r = sub3(p, center);
    const cross = cross3(velocity, r);
    const factor = (radius * radius - dot3(r, r)) / 2;
    return {
      x: cross.x + factor * omega.x,
      y: cross.y + factor * omega.y,
      z: cross.z + factor * omega.z,
    };
  };
}
