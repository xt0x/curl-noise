export function ramp(r: number): number {
	if (r >= 1) {
		return 1;
	}
	if (r <= -1) {
		return -1;
	}
	const r2 = r * r;
	const r3 = r2 * r;
	const r5 = r3 * r2;
	return (15 / 8) * r - (10 / 8) * r3 + (3 / 8) * r5;
}
