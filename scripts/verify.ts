import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { verifyLegacy } from "@fontsource-utils/legacy-verifier";
import { selectPackages } from "./inventory.ts";

async function verifyPackages() {
	if (process.argv.length > 2) throw new Error("Usage: pnpm test");
	const { legacy, mixed } = await selectPackages(process.cwd());
	await verifyLegacy(legacy);
	if (!mixed) return;
	// Publication checks stay with the private publisher, not the submission CLI.
	const verifier = join(import.meta.dirname, "../.fontsource/tooling/packages/publish/src/verify.ts");
	execFileSync(process.execPath, [verifier], { stdio: "inherit" });
}

await verifyPackages();
