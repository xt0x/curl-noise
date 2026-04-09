import { clamp } from "../math/numeric";
import { dot2, length2, sub2 } from "../math/vec2";
import type { SignedDistance2, Vec2 } from "../core/types";

export function circleSdf(center: Vec2, radius: number): SignedDistance2 {
  return {
    distance: (p) => length2(sub2(p, center)) - radius,
  };
}

export function box2Sdf(center: Vec2, halfSize: Vec2): SignedDistance2 {
  return {
    distance: (p) => {
      const dx = Math.abs(p.x - center.x) - halfSize.x;
      const dy = Math.abs(p.y - center.y) - halfSize.y;
      const ox = Math.max(dx, 0);
      const oy = Math.max(dy, 0);
      const outside = Math.hypot(ox, oy);
      const inside = Math.min(Math.max(dx, dy), 0);
      return outside + inside;
    },
  };
}

export function capsule2Sdf(a: Vec2, b: Vec2, radius: number): SignedDistance2 {
  return {
    distance: (p) => {
      const closest = closestPointOnSegment2(p, a, b);
      return length2(sub2(p, closest)) - radius;
    },
  };
}

function closestPointOnSegment2(p: Vec2, a: Vec2, b: Vec2): Vec2 {
  const ab = sub2(b, a);
  const denom = dot2(ab, ab);
  if (denom === 0) {
    return { x: a.x, y: a.y };
  }
  const t = clamp(dot2(sub2(p, a), ab) / denom, 0, 1);
  return { x: a.x + ab.x * t, y: a.y + ab.y * t };
}
