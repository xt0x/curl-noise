import { Xorshift32 } from "./xorshift32";

export function buildPermutationTable(seed: number): number[] {
	const rng = new Xorshift32(seed);
	const values = Array.from({ length: 256 }, (_, index) => index);

	for (let i = values.length - 1; i > 0; i -= 1) {
		const j = rng.nextUint32() % (i + 1);
		const temp = values[i];
		values[i] = values[j];
		values[j] = temp;
	}

	return values.concat(values);
}
