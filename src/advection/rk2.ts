import type { Vec2, Vec3, VectorField2, VectorField3 } from "../core/types";
import { add2, scale2 } from "../math/vec2";
import { add3, scale3 } from "../math/vec3";

export function rk2Step2(
	field: VectorField2,
	p: Vec2,
	t: number,
	dt: number,
): Vec2 {
	const k1 = field(p, t);
	const mid = add2(p, scale2(k1, 0.5 * dt));
	const k2 = field(mid, t + 0.5 * dt);
	return add2(p, scale2(k2, dt));
}

export function rk2Step3(
	field: VectorField3,
	p: Vec3,
	t: number,
	dt: number,
): Vec3 {
	const k1 = field(p, t);
	const mid = add3(p, scale3(k1, 0.5 * dt));
	const k2 = field(mid, t + 0.5 * dt);
	return add3(p, scale3(k2, dt));
}
