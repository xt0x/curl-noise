import type { Vec3 } from "../core/types";

export function obj3(points: Vec3[]): string {
	return `${points.map((p) => `v ${p.x} ${p.y} ${p.z}`).join("\n")}\n`;
}
