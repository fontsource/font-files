import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { join, resolve } from "node:path";

const kinds = ["static", "variable"] as const;
const v6 = (version?: string) => version && Number.parseInt(version, 10) >= 6;

// Every provider package needs an inventory. Only a confirmed version
// replaces its flat predecessor; a preview can coexist with it.
export async function selectPackages(repository: string) {
	const json = async (path: string) => JSON.parse(await readFile(join(repository, path), "utf8"));
	const config = await json("font-publish.json");
	const published: Record<string, { static?: string; variable?: string }> =
		await json("metadata/published.json");
	const remaining = new Set<string>();
	const expected = new Set<string>();
	for (const [id, versions] of Object.entries(published)) {
		for (const kind of kinds) {
			if (versions[kind]) remaining.add(join(kind, id));
		}
	}
	const legacy: string[] = [];
	const seen = new Set<string>();
	const previews = new Set<string>();
	const nested = new Map<string, (typeof kinds)[number]>();
	for (const provider of ["google", "google-icons", "fontsource"]) {
		for (const kind of kinds) nested.set(join("fonts", provider, kind), kind);
	}
	for (const root of [...config.packages, ...nested.keys()]) {
		if (!existsSync(join(repository, root))) continue;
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
			if (nested.get(root) !== (v6(version) ? kind : undefined))
				throw new Error(`Unexpected provider package: ${name}`);
			const confirmed = published[id]?.[kind];
			const preview = v6(version) && !v6(confirmed);
			const names = preview ? previews : seen;
			if (names.has(name)) throw new Error(`Duplicate package: ${name}`);
			names.add(name);
			if (!preview && confirmed) {
				if (confirmed !== version) throw new Error(`Unconfirmed package: ${name}@${version}`);
				remaining.delete(join(kind, id));
			}
			if (v6(version)) {
				expected.add(join(kind, `${id}.json`));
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
	if (process.argv.length > 2) throw new Error("Usage: pnpm test");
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

if (import.meta.main) await verifyPackages();
