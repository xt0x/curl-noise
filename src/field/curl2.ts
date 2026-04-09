import type { Potential2, Vec2 } from "../core/types";
import { derivatives2 } from "./derivatives2";

export function curl2(psi: Potential2, p: Vec2, t: number, h: number): Vec2 {
	const { dx, dy } = derivatives2(psi, p, t, h);
	return { x: dy, y: -dx };
}
