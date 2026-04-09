import type { Vec2 } from "../core/types";

export interface Svg2Options {
	width?: number;
	height?: number;
	pointRadius?: number;
	fill?: string;
	stroke?: string;
}

export function svg2(points: Vec2[], options: Svg2Options = {}): string {
	const width = options.width ?? 512;
	const height = options.height ?? 512;
	const radius = options.pointRadius ?? 1;
	const fill = options.fill ?? "none";
	const stroke = options.stroke ?? "black";

	const circles = points
		.map(
			(p) =>
				`<circle cx="${p.x}" cy="${p.y}" r="${radius}" fill="${fill}" stroke="${stroke}" />`,
		)
		.join("");

	return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${circles}</svg>`;
}
