import type { Potential2, SignedDistance2, Vec2 } from "../core/types";
import { ramp } from "./ramp";

export function constrainPotential2(
	psi: Potential2,
	sdf: SignedDistance2,
	d0: number,
): Potential2 {
	return (p: Vec2, t: number) => ramp(sdf.distance(p) / d0) * psi(p, t);
}
