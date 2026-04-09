import type { SignedDistance2, Vec2 } from "../core/types";

export type SignedDistanceFn2 = (p: Vec2) => number;

export function sdf2(distance: SignedDistanceFn2): SignedDistance2 {
  return {
    distance: (p) => distance(p),
  };
}

export function constantSdf2(value: number): SignedDistance2 {
  return sdf2(() => value);
}
