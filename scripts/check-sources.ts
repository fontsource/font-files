import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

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
// Deleted families have nothing left to build.
const sources = [...families].filter(existsSync);
if (!sources.length) process.exit(0);

const tooling = process.env.FONTSOURCE_TOOLING;
if (!tooling) throw new Error("Set FONTSOURCE_TOOLING to the reviewed Fontsource checkout");
const pnpm = (...args: string[]) =>
	execFileSync("pnpm", args, { cwd: tooling, stdio: "inherit" });
pnpm("--filter", "@fontsource-utils/cli...", "install", "--frozen-lockfile", "--ignore-scripts");
pnpm("--filter", "@fontsource-utils/cli", "build");

const cli = join(tooling, "packages/cli/dist/cli.mjs");
function run(script: string, ...args: string[]) {
	execFileSync(process.execPath, [script, ...args], { stdio: "inherit" });
}

for (const source of sources) {
	const temp = await mkdtemp(join(tmpdir(), "fontsource-"));
	const preview = join(temp, "preview");
	try {
		run("scripts/check-ots.ts", source);
		run(cli, "verify", `./${source}`);
		run(cli, "build", `./${source}`, "--out", preview);
		run("scripts/check-ots.ts", preview);
		run(cli, "verify", preview);
	} finally {
		await rm(temp, { recursive: true, force: true });
	}
}
