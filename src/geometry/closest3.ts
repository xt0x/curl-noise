import type { ClosestPointProvider3, Vec3 } from "../core/types";

export type ClosestPointFn3 = (p: Vec3) => { point: Vec3; normal: Vec3 };

export function closestPoint3(fn: ClosestPointFn3): ClosestPointProvider3 {
	return {
		closestPoint: (p) => fn(p),
	};
}

export function constantClosestPoint3(value: {
	point: Vec3;
	normal: Vec3;
}): ClosestPointProvider3 {
	return closestPoint3(() => ({
		point: { ...value.point },
		normal: { ...value.normal },
	}));
}
