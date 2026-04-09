import type { Vec3, VectorField3 } from "../core/types";
import { rk2Step3 } from "./rk2";
import { rk4Step3 } from "./rk4";

export type AdvectionMethod = "rk2" | "rk4";

export interface AdvectParticles3Options {
  particles: Vec3[];
  field: VectorField3;
  time: number;
  dt: number;
  method?: AdvectionMethod;
}

export function advectParticles3(options: AdvectParticles3Options): Vec3[] {
  const method = options.method ?? "rk2";
  const step = method === "rk4" ? rk4Step3 : rk2Step3;

  return options.particles.map((p) => step(options.field, p, options.time, options.dt));
}
