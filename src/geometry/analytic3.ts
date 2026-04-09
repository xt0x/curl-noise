import { clamp } from "../math/numeric";
import { dot3, length3, normalize3, sub3 } from "../math/vec3";
import type { SignedDistance3, Vec3 } from "../core/types";

export function sphereSdf(center: Vec3, radius: number): SignedDistance3 {
  return {
    distance: (p) => length3(sub3(p, center)) - radius,
    gradient: (p) => {
      const delta = sub3(p, center);
      const len = length3(delta);
      if (len === 0) {
        return { x: 1, y: 0, z: 0 };
      }
      return { x: delta.x / len, y: delta.y / len, z: delta.z / len };
    },
  };
}

export function plane3Sdf(point: Vec3, normal: Vec3): SignedDistance3 {
  const n = normalize3(normal);
  return {
    distance: (p) => dot3(sub3(p, point), n),
    gradient: () => n,
  };
}

export function box3Sdf(center: Vec3, halfSize: Vec3): SignedDistance3 {
  return {
    distance: (p) => {
      const dx = Math.abs(p.x - center.x) - halfSize.x;
      const dy = Math.abs(p.y - center.y) - halfSize.y;
      const dz = Math.abs(p.z - center.z) - halfSize.z;
      const ox = Math.max(dx, 0);
      const oy = Math.max(dy, 0);
      const oz = Math.max(dz, 0);
      const outside = Math.hypot(ox, oy, oz);
      const inside = Math.min(Math.max(dx, dy, dz), 0);
      return outside + inside;
    },
    gradient: (p) => {
      const dx = p.x - center.x;
      const dy = p.y - center.y;
      const dz = p.z - center.z;
      const qx = Math.abs(dx) - halfSize.x;
      const qy = Math.abs(dy) - halfSize.y;
      const qz = Math.abs(dz) - halfSize.z;

      const ox = Math.max(qx, 0);
      const oy = Math.max(qy, 0);
      const oz = Math.max(qz, 0);
      const outsideLen = Math.hypot(ox, oy, oz);

      if (outsideLen > 0) {
        const gx = dx >= 0 ? ox : -ox;
        const gy = dy >= 0 ? oy : -oy;
        const gz = dz >= 0 ? oz : -oz;
        const len = Math.hypot(gx, gy, gz);
        if (len === 0) {
          return { x: 1, y: 0, z: 0 };
        }
        return { x: gx / len, y: gy / len, z: gz / len };
      }

      const maxQ = Math.max(qx, qy, qz);
      if (maxQ === qx) {
        return { x: dx >= 0 ? 1 : -1, y: 0, z: 0 };
      }
      if (maxQ === qy) {
        return { x: 0, y: dy >= 0 ? 1 : -1, z: 0 };
      }
      return { x: 0, y: 0, z: dz >= 0 ? 1 : -1 };
    },
  };
}

export function capsule3Sdf(a: Vec3, b: Vec3, radius: number): SignedDistance3 {
  return {
    distance: (p) => {
      const closest = closestPointOnSegment3(p, a, b);
      return length3(sub3(p, closest)) - radius;
    },
    gradient: (p) => {
      const closest = closestPointOnSegment3(p, a, b);
      const delta = sub3(p, closest);
      const len = length3(delta);
      if (len === 0) {
        return { x: 1, y: 0, z: 0 };
      }
      return { x: delta.x / len, y: delta.y / len, z: delta.z / len };
    },
  };
}

function closestPointOnSegment3(p: Vec3, a: Vec3, b: Vec3): Vec3 {
  const ab = sub3(b, a);
  const denom = dot3(ab, ab);
  if (denom === 0) {
    return { x: a.x, y: a.y, z: a.z };
  }
  const t = clamp(dot3(sub3(p, a), ab) / denom, 0, 1);
  return { x: a.x + ab.x * t, y: a.y + ab.y * t, z: a.z + ab.z * t };
}
