import type { Vec2, Vec3, VectorField2, VectorField3 } from "../core/types";
import { add2, scale2 } from "../math/vec2";
import { add3, scale3 } from "../math/vec3";

export function rk4Step2(
	field: VectorField2,
	p: Vec2,
	t: number,
	dt: number,
): Vec2 {
	const k1 = field(p, t);
	const k2 = field(add2(p, scale2(k1, 0.5 * dt)), t + 0.5 * dt);
	const k3 = field(add2(p, scale2(k2, 0.5 * dt)), t + 0.5 * dt);
	const k4 = field(add2(p, scale2(k3, dt)), t + dt);
	const sum = add2(add2(k1, scale2(k2, 2)), add2(scale2(k3, 2), k4));
	return add2(p, scale2(sum, dt / 6));
}

export function rk4Step3(
	field: VectorField3,
	p: Vec3,
	t: number,
	dt: number,
): Vec3 {
	const k1 = field(p, t);
	const k2 = field(add3(p, scale3(k1, 0.5 * dt)), t + 0.5 * dt);
	const k3 = field(add3(p, scale3(k2, 0.5 * dt)), t + 0.5 * dt);
	const k4 = field(add3(p, scale3(k3, dt)), t + dt);
	const sum = add3(add3(k1, scale3(k2, 2)), add3(scale3(k3, 2), k4));
	return add3(p, scale3(sum, dt / 6));
}
