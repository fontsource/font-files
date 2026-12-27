import { execFileSync } from "node:child_process";
import { join } from "node:path";

export function toolingRoot() {
	const root = process.env.FONTSOURCE_TOOLING;
	if (!root) throw new Error("Set FONTSOURCE_TOOLING to the reviewed Fontsource checkout");
	return root;
}

export function runTool(script: string, ...args: string[]) {
	const path = join(toolingRoot(), "packages", script);
	execFileSync(process.execPath, [path, ...args], { stdio: "inherit" });
}

export function checkFonts(...args: string[]) {
	runTool("registry/scripts/check-ots.ts", ...args);
}
