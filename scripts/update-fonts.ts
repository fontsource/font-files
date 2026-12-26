import { appendFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { checkFamily } from "./check-family.ts";
import { toolingRoot } from "./tooling.ts";

const { positionals, values } = parseArgs({
	allowPositionals: true,
	options: {
		check: { type: "boolean" },
		tag: { type: "string" },
		update: { type: "boolean" },
	},
});
const { check, tag, update } = values;
if (
	positionals.length > 1 ||
	(!check && !positionals.length) ||
	(check && update) ||
	(tag !== undefined && (check || update))
) {
	throw new Error("Usage: mise run update-fonts <recipe> [--tag <tag> | --update] | --check [recipe]");
}

// Keep the REST credential out of the build and sanitizer subprocesses.
const token = process.env.FONTSOURCE_GITHUB_TOKEN;
delete process.env.FONTSOURCE_GITHUB_TOKEN;
const { checkRelease, stageRelease } = await import(
	pathToFileURL(join(toolingRoot(), "packages/recipes/index.ts")).href
);
const root = process.cwd();
if (check) {
	if (typeof checkRelease !== "function")
		throw new Error("Update FONTSOURCE_TOOLING to a checkout with recipe health checks");

	// Include orphaned locks: deleting only half of a pair must fail the check.
	const keys = new Set(positionals);
	if (!keys.size) {
		for (const file of await readdir("recipes")) {
			if (/\.(toml|lock)$/.test(file)) keys.add(file.slice(0, -5));
		}
	}
	if (!keys.size) throw new Error("No recipes found");
	const failed: string[] = [];
	const updates: string[] = [];
	for (const key of [...keys].sort()) {
		console.log(`Checking recipe: ${key}`);
		try {
			const latest = await checkRelease(root, key, checkFamily, token);
			if (latest) updates.push(key);
			console.log(`${key}: ${latest ? `update available (${latest})` : "ok"}`);
		} catch (error) {
			console.error(`${key}:`, error);
			failed.push(key);
		}
	}
	const summary = [`Checked ${keys.size} recipes; ${failed.length} failed.`];
	if (failed.length) summary.push(`Failed recipes: ${failed.join(", ")}`);
	if (updates.length) summary.push(`Updates available: ${updates.join(", ")}`);
	console.log(summary.join("\n"));
	if (process.env.GITHUB_STEP_SUMMARY)
		await appendFile(process.env.GITHUB_STEP_SUMMARY, summary.join("\n\n") + "\n");
	if (failed.length) process.exitCode = 1;
} else {
	const result = await stageRelease(root, positionals[0], { tag, update, token }, checkFamily);
	console.log(JSON.stringify(result, null, 2));
}
