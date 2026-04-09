import type { Potential3, Vec3 } from "../core/types";

export function uniformPotential3(velocity: Vec3): Potential3 {
  return (p) => ({
    x: 0.5 * (velocity.y * p.z - velocity.z * p.y),
    y: 0.5 * (velocity.z * p.x - velocity.x * p.z),
    z: 0.5 * (velocity.x * p.y - velocity.y * p.x),
  });
}
