import type { Vec4 } from "../core/types";

export function vec4(x: number, y: number, z: number, w: number): Vec4 {
	return { x, y, z, w };
}

export function add4(a: Vec4, b: Vec4): Vec4 {
	return { x: a.x + b.x, y: a.y + b.y, z: a.z + b.z, w: a.w + b.w };
}

export function sub4(a: Vec4, b: Vec4): Vec4 {
	return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z, w: a.w - b.w };
}

export function scale4(v: Vec4, s: number): Vec4 {
	return { x: v.x * s, y: v.y * s, z: v.z * s, w: v.w * s };
}

export function dot4(a: Vec4, b: Vec4): number {
	return a.x * b.x + a.y * b.y + a.z * b.z + a.w * b.w;
}

export function length4(v: Vec4): number {
	return Math.hypot(v.x, v.y, v.z, v.w);
}

export function normalize4(v: Vec4): Vec4 {
	const len = length4(v);
	if (len === 0) {
		return { x: 0, y: 0, z: 0, w: 0 };
	}
	return scale4(v, 1 / len);
}
