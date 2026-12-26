import { selectPackages } from "./inventory.ts";
import { runTool } from "./tooling.ts";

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
	runTool("publish/src/verify.ts");
}

await verifyPackages();
