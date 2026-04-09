export interface JsonRenderOptions {
	pretty?: boolean;
	space?: number;
}

export function jsonRender(
	value: unknown,
	options: JsonRenderOptions = {},
): string {
	if (options.pretty) {
		return JSON.stringify(value, null, options.space ?? 2);
	}
	return JSON.stringify(value);
}
