import type { Potential2, Vec2 } from "../core/types";

export interface Derivatives2 {
	dx: number;
	dy: number;
}

export function derivatives2(
	psi: Potential2,
	p: Vec2,
	t: number,
	h: number,
): Derivatives2 {
	const fx1 = psi({ x: p.x + h, y: p.y }, t);
	const fx0 = psi({ x: p.x - h, y: p.y }, t);
	const fy1 = psi({ x: p.x, y: p.y + h }, t);
	const fy0 = psi({ x: p.x, y: p.y - h }, t);

	return {
		dx: (fx1 - fx0) / (2 * h),
		dy: (fy1 - fy0) / (2 * h),
	};
}
