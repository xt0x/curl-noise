import type { Potential3, Vec3 } from "../core/types";

export interface Derivatives3 {
	d1dx: number;
	d1dy: number;
	d1dz: number;
	d2dx: number;
	d2dy: number;
	d2dz: number;
	d3dx: number;
	d3dy: number;
	d3dz: number;
}

export function derivatives3(
	psi: Potential3,
	p: Vec3,
	t: number,
	h: number,
): Derivatives3 {
	const fx1 = psi({ x: p.x + h, y: p.y, z: p.z }, t);
	const fx0 = psi({ x: p.x - h, y: p.y, z: p.z }, t);
	const fy1 = psi({ x: p.x, y: p.y + h, z: p.z }, t);
	const fy0 = psi({ x: p.x, y: p.y - h, z: p.z }, t);
	const fz1 = psi({ x: p.x, y: p.y, z: p.z + h }, t);
	const fz0 = psi({ x: p.x, y: p.y, z: p.z - h }, t);

	return {
		d1dx: (fx1.x - fx0.x) / (2 * h),
		d1dy: (fy1.x - fy0.x) / (2 * h),
		d1dz: (fz1.x - fz0.x) / (2 * h),
		d2dx: (fx1.y - fx0.y) / (2 * h),
		d2dy: (fy1.y - fy0.y) / (2 * h),
		d2dz: (fz1.y - fz0.y) / (2 * h),
		d3dx: (fx1.z - fx0.z) / (2 * h),
		d3dy: (fy1.z - fy0.z) / (2 * h),
		d3dz: (fz1.z - fz0.z) / (2 * h),
	};
}
