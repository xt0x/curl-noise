import type { Vec2, VectorField2 } from "../core/types";

export function divergence2(field: VectorField2, p: Vec2, t: number, h: number): number {
  const fx1 = field({ x: p.x + h, y: p.y }, t).x;
  const fx0 = field({ x: p.x - h, y: p.y }, t).x;
  const fy1 = field({ x: p.x, y: p.y + h }, t).y;
  const fy0 = field({ x: p.x, y: p.y - h }, t).y;

  const dx = (fx1 - fx0) / (2 * h);
  const dy = (fy1 - fy0) / (2 * h);

  return dx + dy;
}
