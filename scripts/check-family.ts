import { execFileSync } from "node:child_process";
import { mkdtempDisposable } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

function run(script: string, ...args: string[]) {
	execFileSync(process.execPath, [script, ...args], { stdio: "inherit" });
}

export async function checkFamily(tooling: string, directory: string) {
	const cli = join(tooling, "packages/cli/dist/cli.mjs");
	const ots = join(import.meta.dirname, "check-ots.ts");
	const source = resolve(directory);
	await using temp = await mkdtempDisposable(join(tmpdir(), "fontsource-"));
	const preview = join(temp.path, "preview");
	run(ots, source);
	run(cli, "verify", source);
	run(cli, "build", source, "--out", preview);
	run(ots, preview);
	run(cli, "verify", preview);
}
