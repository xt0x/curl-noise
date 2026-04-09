import type { Vec3, VectorField3 } from "../core/types";

export function divergence3(field: VectorField3, p: Vec3, t: number, h: number): number {
  const fx1 = field({ x: p.x + h, y: p.y, z: p.z }, t).x;
  const fx0 = field({ x: p.x - h, y: p.y, z: p.z }, t).x;
  const fy1 = field({ x: p.x, y: p.y + h, z: p.z }, t).y;
  const fy0 = field({ x: p.x, y: p.y - h, z: p.z }, t).y;
  const fz1 = field({ x: p.x, y: p.y, z: p.z + h }, t).z;
  const fz0 = field({ x: p.x, y: p.y, z: p.z - h }, t).z;

  const dx = (fx1 - fx0) / (2 * h);
  const dy = (fy1 - fy0) / (2 * h);
  const dz = (fz1 - fz0) / (2 * h);

  return dx + dy + dz;
}
