import { verifyLegacy } from "@fontsource-utils/legacy-verifier";
import { selectPackages } from "./inventory.ts";
import { runTool } from "./tooling.ts";

async function verifyPackages() {
	if (process.argv.length > 2) throw new Error("Usage: pnpm test");
	const { legacy, mixed } = await selectPackages(process.cwd());
	await verifyLegacy(legacy);
	if (!mixed) return;
	runTool("publish/src/verify.ts");
}

await verifyPackages();
