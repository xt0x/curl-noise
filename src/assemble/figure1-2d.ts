import { ramp } from "../boundary/ramp";
import type { Potential2, SignedDistance2, Vec2 } from "../core/types";
import { clamp } from "../math/numeric";
import { length2, sub2 } from "../math/vec2";
import type { Noise3 } from "../noise/types";

export interface Figure1Config {
	sdf: SignedDistance2;
	noise: Noise3;
	d0: number;
	controlCenter: Vec2;
	controlRadius: number;
	timeScale?: number;
}

export function figure1Potential2(config: Figure1Config): Potential2 {
	const timeScale = config.timeScale ?? 1;
	return (p, t) => {
		const d = config.sdf.distance(p);
		const r =
			config.controlRadius === 0
				? 0
				: length2(sub2(p, config.controlCenter)) / config.controlRadius;
		const s = clamp(1 - r, 0, 1);
		const a = smoothstep01(s);
		const n = config.noise.sample(
			p.x / config.d0,
			p.y / config.d0,
			t / timeScale,
		);
		return ramp(d / config.d0) * a * n;
	};
}

function smoothstep01(s: number): number {
	return 6 * s ** 5 - 15 * s ** 4 + 10 * s ** 3;
}
