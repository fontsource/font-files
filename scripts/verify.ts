import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { selectPackages } from "./inventory.ts";

async function verifyPackages() {
	if (process.argv.length > 2) throw new Error("Usage: pnpm test");
	const { legacy, mixed } = await selectPackages(process.cwd());
	const { verify } = await import("@fontsource-utils/cli");
	const errors: unknown[] = [];
	for (const font of legacy) {
		try {
			await verify({ font, ci: true, cwd: "fonts/other" });
		} catch (error) {
			errors.push(new Error(`${font}: ${error}`));
		}
	}
	if (errors.length) throw new AggregateError(errors, "Invalid v5 packages");
	if (!mixed) return;
	const tooling = process.env.FONTSOURCE_TOOLING;
	if (!tooling) throw new Error("Set FONTSOURCE_TOOLING to the reviewed Fontsource checkout");
	execFileSync("node", [join(tooling, "packages/publish/src/verify.ts")], { stdio: "inherit" });
}

await verifyPackages();
