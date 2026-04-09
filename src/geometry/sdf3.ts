import type { SignedDistance3, Vec3 } from "../core/types";

export type SignedDistanceFn3 = (p: Vec3) => number;
export type GradientFn3 = (p: Vec3) => Vec3;

export function sdf3(
	distance: SignedDistanceFn3,
	gradient: GradientFn3,
): SignedDistance3 {
	return {
		distance: (p) => distance(p),
		gradient: (p) => gradient(p),
	};
}

export function constantSdf3(
	distanceValue: number,
	gradientValue: Vec3,
): SignedDistance3 {
	return sdf3(
		() => distanceValue,
		() => ({ ...gradientValue }),
	);
}
