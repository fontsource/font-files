import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdtemp, readdir, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const kinds = ["static", "variable"] as const;
const v6 = (version?: string) => version && Number.parseInt(version, 10) >= 6;

// Export verifies confirmed packages. Check the reverse direction too: no
// local v6 descriptor or inventory may silently fall outside the index.
export async function selectPackages(repository: string) {
	const json = async (path: string) => JSON.parse(await readFile(join(repository, path), "utf8"));
	const config = await json("font-publish.json");
	const published: Record<string, { static?: string; variable?: string }> =
		await json("metadata/published.json");
	const expected = new Set<string>();
	for (const [id, versions] of Object.entries(published)) {
		for (const kind of kinds) {
			if (v6(versions[kind])) expected.add(join(kind, `${id}.json`));
		}
	}
	const legacy: string[] = [];
	const remaining = new Set(expected);
	const seen = new Set<string>();
	const nested = new Map<string, (typeof kinds)[number]>();
	if (config.providerLayout) {
		for (const provider of ["google", "google-icons", "fontsource"]) {
			for (const kind of kinds) nested.set(join("fonts", provider, kind), kind);
		}
	}
	for (const root of [...config.packages, ...nested.keys()]) {
		if (config.providerLayout && !existsSync(join(repository, root))) continue;
		for (const entry of await readdir(join(repository, root), { withFileTypes: true })) {
			if (!entry.isDirectory()) continue;
			const id = entry.name;
			if (nested.has(join(root, id))) {
				if (existsSync(join(repository, root, id, "package.json")))
					throw new Error(`Reserved package directory: ${root}/${id}`);
				continue;
			}
			const { name, version } = await json(join(root, id, "package.json"));
			const kind = name === `@fontsource-variable/${id}` ? "variable" : "static";
			if (kind === "static" && name !== `@fontsource/${id}`)
				throw new Error(`Unexpected package: ${name}`);
			if (seen.has(name)) throw new Error(`Duplicate package: ${name}`);
			seen.add(name);
			if (nested.has(root) && (nested.get(root) !== kind || !v6(version)))
				throw new Error(`Unexpected provider package: ${name}`);
			if (v6(version)) {
				if (published[id]?.[kind] !== version || !remaining.delete(join(kind, `${id}.json`)))
					throw new Error(`Unconfirmed package: ${name}@${version}`);
			} else if (resolve(root) === resolve("fonts/other")) {
				legacy.push(id);
			}
		}
	}
	if (remaining.size) throw new Error(`Missing packages: ${[...remaining].join(", ")}`);
	const inventory = join(repository, "metadata/artifacts");
	const mixed = existsSync(inventory);
	if (mixed) {
		for (const file of await readdir(inventory, { recursive: true })) {
			if (file !== "static" && file !== "variable" && !expected.delete(file))
				throw new Error(`Unexpected inventory: ${file}`);
		}
	}
	if (expected.size) throw new Error(`Missing inventories: ${[...expected].join(", ")}`);
	return { legacy, mixed };
}

async function verifyPackages() {
	const { legacy, mixed } = await selectPackages(process.cwd());
	if (process.argv[2] === "--require-v5") {
		if (mixed) throw new Error("V6 review checkout: legacy publication is disabled.");
		return;
	}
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
	if (!tooling) throw new Error("Set FONTSOURCE_TOOLING to the reviewed Fontsource checkout (see V6.md)");
	const work = await mkdtemp(join(tmpdir(), "fontsource-verify-"));
	try {
		execFileSync("node", [
			join(tooling, "packages/publish/src/package-tree.ts"),
			"--font-files", process.cwd(), "--export", "--out", join(work, "verified"),
		], { stdio: "inherit" });
	} finally {
		await rm(work, { recursive: true, force: true });
	}
}

if (import.meta.main) await verifyPackages();
