import { ramp } from "../boundary/ramp";
import { DIFF_STEP_SCALE, PERLIN4_OFFSETS } from "../core/spec-constants";
import type { Vec4 } from "../core/types";
import { defaultDiffStep2, defaultDiffStep3 } from "../math/domain";

export interface SpecFixedPoints {
	diffStepScale: number;
	perlin4Offsets: Vec4[];
}

export interface SpecCheckResult {
	id: string;
	ok: boolean;
	expected: string;
	actual: string;
}

export function specFixedPoints(): SpecFixedPoints {
	return {
		diffStepScale: DIFF_STEP_SCALE,
		perlin4Offsets: PERLIN4_OFFSETS.map((offset) => ({ ...offset })),
	};
}

export function verifySpecFixedPoints(): SpecCheckResult[] {
	const expectedOffsets: Vec4[] = [
		{ x: 0, y: 0, z: 0, w: 0 },
		{ x: 37, y: 61, z: 17, w: 29 },
		{ x: 113, y: 19, z: 73, w: 47 },
	];

	const offsetMatches = arraysEqual(expectedOffsets, PERLIN4_OFFSETS);
	const rampSamples = [
		{ r: -2, expected: -1 },
		{ r: -1, expected: -1 },
		{ r: 0, expected: 0 },
		{ r: 1, expected: 1 },
		{ r: 2, expected: 1 },
	];
	const rampSampleMatches = rampSamples.every(
		(sample) => ramp(sample.r) === sample.expected,
	);
	const rampOdd = nearlyEqual(ramp(-0.37), -ramp(0.37), 1e-12);

	const domain2Step = defaultDiffStep2({
		min: { x: 0, y: -1 },
		max: { x: 10, y: 3 },
	});
	const domain3Step = defaultDiffStep3({
		min: { x: 0, y: 0, z: 0 },
		max: { x: 1, y: 2, z: 5 },
	});

	return [
		{
			id: "diff-step-scale",
			ok: DIFF_STEP_SCALE === 1e-4,
			expected: "1e-4",
			actual: DIFF_STEP_SCALE.toString(),
		},
		{
			id: "perlin4-offsets",
			ok: offsetMatches,
			expected: JSON.stringify(expectedOffsets),
			actual: JSON.stringify(PERLIN4_OFFSETS),
		},
		{
			id: "ramp-samples",
			ok: rampSampleMatches && rampOdd,
			expected: "ramp(-2)=-1,ramp(-1)=-1,ramp(0)=0,ramp(1)=1,ramp(2)=1,odd",
			actual: `ramp(-2)=${ramp(-2)},ramp(-1)=${ramp(-1)},ramp(0)=${ramp(0)},ramp(1)=${ramp(1)},ramp(2)=${ramp(2)},odd=${rampOdd}`,
		},
		{
			id: "diff-step-domain2",
			ok: nearlyEqual(domain2Step, 0.001, 1e-12),
			expected: "0.001",
			actual: domain2Step.toString(),
		},
		{
			id: "diff-step-domain3",
			ok: nearlyEqual(domain3Step, 0.0005, 1e-12),
			expected: "0.0005",
			actual: domain3Step.toString(),
		},
	];
}

function arraysEqual(
	expected: ReadonlyArray<Vec4>,
	actual: ReadonlyArray<Vec4>,
): boolean {
	if (expected.length !== actual.length) {
		return false;
	}
	for (let i = 0; i < expected.length; i += 1) {
		const a = expected[i];
		const b = actual[i];
		if (a.x !== b.x || a.y !== b.y || a.z !== b.z || a.w !== b.w) {
			return false;
		}
	}
	return true;
}

function nearlyEqual(a: number, b: number, eps: number): boolean {
	return Math.abs(a - b) <= eps;
}
