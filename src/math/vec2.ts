import type { Vec2 } from "../core/types";

export function vec2(x: number, y: number): Vec2 {
	return { x, y };
}

export function add2(a: Vec2, b: Vec2): Vec2 {
	return { x: a.x + b.x, y: a.y + b.y };
}

export function sub2(a: Vec2, b: Vec2): Vec2 {
	return { x: a.x - b.x, y: a.y - b.y };
}

export function scale2(v: Vec2, s: number): Vec2 {
	return { x: v.x * s, y: v.y * s };
}

export function dot2(a: Vec2, b: Vec2): number {
	return a.x * b.x + a.y * b.y;
}

export function length2(v: Vec2): number {
	return Math.hypot(v.x, v.y);
}

export function distance2(a: Vec2, b: Vec2): number {
	return Math.hypot(a.x - b.x, a.y - b.y);
}

export function normalize2(v: Vec2): Vec2 {
	const len = length2(v);
	if (len === 0) {
		return { x: 0, y: 0 };
	}
	return scale2(v, 1 / len);
}
