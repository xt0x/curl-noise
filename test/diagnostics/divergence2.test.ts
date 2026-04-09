import { describe, expect, it } from "vitest";
import { divergence2 } from "../../src/diagnostics/divergence2";
import type { VectorField2 } from "../../src/core/types";

describe("divergence2", () => {
  it("approximates divergence with central differences", () => {
    const field: VectorField2 = (p) => ({ x: p.x * p.x, y: p.y * p.y });
    const value = divergence2(field, { x: 1, y: 2 }, 0, 1e-4);
    expect(value).toBeCloseTo(6, 4);
  });
});
