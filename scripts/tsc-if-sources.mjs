import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = fileURLToPath(new URL('..', import.meta.url));
const srcDir = join(rootDir, 'src');

let hasSources = false;
if (existsSync(srcDir)) {
	const stack = [srcDir];
	while (stack.length > 0 && !hasSources) {
		const dir = stack.pop();
		if (!dir) {
			break;
		}
		for (const entry of readdirSync(dir, { withFileTypes: true })) {
			if (entry.isDirectory()) {
				if (entry.name.startsWith('.')) {
					continue;
				}
				stack.push(join(dir, entry.name));
				continue;
			}
			if (!entry.isFile()) {
				continue;
			}
			if (
				entry.name.endsWith('.ts') ||
				entry.name.endsWith('.tsx') ||
				entry.name.endsWith('.mts') ||
				entry.name.endsWith('.cts')
			) {
				hasSources = true;
				break;
			}
		}
	}
}

if (!hasSources) {
	process.exit(0);
}

const shouldEmit = process.argv.includes('--emit');
const tscArgs = shouldEmit ? ['exec', 'tsc', '-p', 'tsconfig.json'] : ['exec', 'tsc', '-p', 'tsconfig.json', '--noEmit'];
const result = spawnSync('pnpm', tscArgs, { stdio: 'inherit', cwd: rootDir });

if (result.error) {
	throw result.error;
}

process.exit(result.status ?? 1);
