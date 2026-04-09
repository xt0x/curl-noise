import type { SignedDistance2, Vec2, VectorField2 } from "../core/types";
import { dot2, normalize2 } from "../math/vec2";

export function boundaryNormal2(
	field: VectorField2,
	sdf: SignedDistance2,
	p: Vec2,
	t: number,
	h: number,
): number {
	const dx =
		(sdf.distance({ x: p.x + h, y: p.y }) -
			sdf.distance({ x: p.x - h, y: p.y })) /
		(2 * h);
	const dy =
		(sdf.distance({ x: p.x, y: p.y + h }) -
			sdf.distance({ x: p.x, y: p.y - h })) /
		(2 * h);
	const n = normalize2({ x: dx, y: dy });
	const v = field(p, t);
	return dot2(v, n);
}
