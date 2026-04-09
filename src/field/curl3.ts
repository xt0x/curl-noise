import type { Potential3, Vec3 } from "../core/types";
import { derivatives3 } from "./derivatives3";

export function curl3(psi: Potential3, p: Vec3, t: number, h: number): Vec3 {
	const d = derivatives3(psi, p, t, h);
	return {
		x: d.d3dy - d.d2dz,
		y: d.d1dz - d.d3dx,
		z: d.d2dx - d.d1dy,
	};
}
