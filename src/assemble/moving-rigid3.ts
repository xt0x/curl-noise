import { constrainPotential3 } from "../boundary/constrain3";
import type {
	Potential3,
	SharpFeatureDistance3,
	SignedDistance3,
	Vec3,
} from "../core/types";

export interface MovingRigidConfig {
	base: Potential3;
	rigid: Potential3;
	blend: (p: Vec3) => number;
	sdf: SignedDistance3;
	sharp?: SharpFeatureDistance3;
	d0: number;
}

export function movingRigidPotential3(config: MovingRigidConfig): Potential3 {
	const baseConstrained = constrainPotential3(
		config.base,
		config.sdf,
		config.sharp,
		config.d0,
	);

	return (p, t) => {
		const base = baseConstrained(p, t);
		const rigid = config.rigid(p, t);
		const w = config.blend(p);
		return {
			x: base.x + w * rigid.x,
			y: base.y + w * rigid.y,
			z: base.z + w * rigid.z,
		};
	};
}
