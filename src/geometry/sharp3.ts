import type { SharpFeatureDistance3, Vec3 } from "../core/types";

export type SharpDistanceFn3 = (p: Vec3) => number;

export function sharpDistance3(fn: SharpDistanceFn3): SharpFeatureDistance3 {
  return {
    distanceToSharpFeature: (p) => fn(p),
  };
}

export function constantSharpDistance3(value: number): SharpFeatureDistance3 {
  return sharpDistance3(() => value);
}
