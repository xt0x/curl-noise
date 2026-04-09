import type { Potential2, Vec2 } from "../core/types";

export function uniformPotential2(velocity: Vec2): Potential2 {
  return (p) => velocity.x * p.y - velocity.y * p.x;
}
