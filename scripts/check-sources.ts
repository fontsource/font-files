import { execFileSync } from "node:child_process";
import { lstatSync } from "node:fs";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { checkFonts, runTool, toolingRoot } from "./tooling.ts";

const base = process.argv[2];
if (!base) throw new Error("Usage: mise run check-sources <base>");

function git(...args: string[]) {
	return execFileSync("git", args, { encoding: "utf8" });
}

// Include both sides of a move, even when only the old family lost a face.
const paths = git("diff", "--no-renames", "--name-only", "-z", "--end-of-options", base, "HEAD", "--", "sources/");

const families = new Set<string>();
for (const path of paths.split("\0")) {
	if (!path) continue;
	const id = path.split("/")[1];
	if (!/^[a-z0-9-]+$/.test(id)) throw new Error(`Invalid source path: ${path}`);
	families.add(`sources/${id}`);
}
if (!families.size) process.exit(0);

if (git("config", "--bool", "--default", "false", "core.sparseCheckout").trim() === "true") {
	git("sparse-checkout", "add", ...families);
}
// Skip deletions, but keep broken symlinks for the sanitizer to reject.
const sources = [...families].filter(path => lstatSync(path, { throwIfNoEntry: false }));
if (!sources.length) process.exit(0);

const tooling = toolingRoot();
const pnpm = (...args: string[]) =>
	execFileSync("pnpm", args, { cwd: tooling, stdio: "inherit" });
pnpm("--filter", "@fontsource-utils/cli...", "install", "--frozen-lockfile", "--ignore-scripts");
pnpm("--filter", "@fontsource-utils/cli", "build");

const cli = "cli/dist/cli.mjs";

for (const source of sources) {
	const temp = await mkdtemp(join(tmpdir(), "fontsource-"));
	const preview = join(temp, "preview");
	try {
		checkFonts(source);
		runTool(cli, "verify", `./${source}`);
		runTool(cli, "build", `./${source}`, "--out", preview);
		checkFonts(preview);
		runTool(cli, "verify", preview);
	} finally {
		await rm(temp, { recursive: true, force: true });
	}
}
