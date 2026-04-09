export function clamp(value: number, min: number, max: number): number {
	if (value < min) {
		return min;
	}
	if (value > max) {
		return max;
	}
	return value;
}

export function clamp01(value: number): number {
	return clamp(value, 0, 1);
}

export function lerp(a: number, b: number, t: number): number {
	return a + t * (b - a);
}

export function perlinFade(t: number): number {
	return t * t * t * (t * (t * 6 - 15) + 10);
}
