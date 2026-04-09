import { DIFF_STEP_SCALE } from "../core/spec-constants";
import type { Domain2, Domain3 } from "../core/types";

export function domainExtent2(domain: Domain2): number {
	const dx = domain.max.x - domain.min.x;
	const dy = domain.max.y - domain.min.y;
	return Math.max(dx, dy);
}

export function domainExtent3(domain: Domain3): number {
	const dx = domain.max.x - domain.min.x;
	const dy = domain.max.y - domain.min.y;
	const dz = domain.max.z - domain.min.z;
	return Math.max(dx, dy, dz);
}

export function defaultDiffStep2(domain: Domain2): number {
	return DIFF_STEP_SCALE * domainExtent2(domain);
}

export function defaultDiffStep3(domain: Domain3): number {
	return DIFF_STEP_SCALE * domainExtent3(domain);
}
