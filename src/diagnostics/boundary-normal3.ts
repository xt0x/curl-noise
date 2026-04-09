import type { SignedDistance3, Vec3, VectorField3 } from "../core/types";
import { dot3, normalize3 } from "../math/vec3";

export function boundaryNormal3(
	field: VectorField3,
	sdf: SignedDistance3,
	p: Vec3,
	t: number,
): number {
	const n = normalize3(sdf.gradient(p));
	const v = field(p, t);
	return dot3(v, n);
}
