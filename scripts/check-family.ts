import { mkdtempDisposable } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { checkFonts, runTool } from "./tooling.ts";

export async function checkFamily(directory: string) {
	const cli = "cli/dist/cli.mjs";
	const source = resolve(directory);
	await using temp = await mkdtempDisposable(join(tmpdir(), "fontsource-"));
	const preview = join(temp.path, "preview");
	checkFonts(source);
	runTool(cli, "verify", source);
	runTool(cli, "build", source, "--out", preview);
	checkFonts(preview);
	runTool(cli, "verify", preview);
}
