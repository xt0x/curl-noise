import type { Vec3 } from "../core/types";

export function vec3(x: number, y: number, z: number): Vec3 {
	return { x, y, z };
}

export function add3(a: Vec3, b: Vec3): Vec3 {
	return { x: a.x + b.x, y: a.y + b.y, z: a.z + b.z };
}

export function sub3(a: Vec3, b: Vec3): Vec3 {
	return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z };
}

export function scale3(v: Vec3, s: number): Vec3 {
	return { x: v.x * s, y: v.y * s, z: v.z * s };
}

export function dot3(a: Vec3, b: Vec3): number {
	return a.x * b.x + a.y * b.y + a.z * b.z;
}

export function length3(v: Vec3): number {
	return Math.hypot(v.x, v.y, v.z);
}

export function distance3(a: Vec3, b: Vec3): number {
	return Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
}

export function normalize3(v: Vec3): Vec3 {
	const len = length3(v);
	if (len === 0) {
		return { x: 0, y: 0, z: 0 };
	}
	return scale3(v, 1 / len);
}

export function cross3(a: Vec3, b: Vec3): Vec3 {
	return {
		x: a.y * b.z - a.z * b.y,
		y: a.z * b.x - a.x * b.z,
		z: a.x * b.y - a.y * b.x,
	};
}
