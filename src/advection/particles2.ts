import type { Vec2, VectorField2 } from "../core/types";
import { rk2Step2 } from "./rk2";
import { rk4Step2 } from "./rk4";

export type AdvectionMethod = "rk2" | "rk4";

export interface AdvectParticles2Options {
  particles: Vec2[];
  field: VectorField2;
  time: number;
  dt: number;
  method?: AdvectionMethod;
}

export function advectParticles2(options: AdvectParticles2Options): Vec2[] {
  const method = options.method ?? "rk2";
  const step = method === "rk4" ? rk4Step2 : rk2Step2;

  return options.particles.map((p) => step(options.field, p, options.time, options.dt));
}
