import type { ClosestPointProvider2, Vec2 } from "../core/types";

export type ClosestPointFn2 = (p: Vec2) => { point: Vec2; normal: Vec2 };

export function closestPoint2(fn: ClosestPointFn2): ClosestPointProvider2 {
	return {
		closestPoint: (p) => fn(p),
	};
}

export function constantClosestPoint2(value: {
	point: Vec2;
	normal: Vec2;
}): ClosestPointProvider2 {
	return closestPoint2(() => ({
		point: { ...value.point },
		normal: { ...value.normal },
	}));
}
