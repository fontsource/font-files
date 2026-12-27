import assert from "node:assert/strict";
import { mkdir, mkdtempDisposable, readFile, readdir, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { RecipeReport } from "./recipe-report.ts";

test("the completed review bundles verified families and reports failures as text", async () => {
	await using root = await mkdtempDisposable(join(tmpdir(), "recipe-report-"));
	const output = join(root.path, "review");
	await mkdir(output);
	const report = new RecipeReport(output);
	const release = { repository: "example/fonts", tag: "v1", originals: {} };
	for (const id of ["sans", "mono"]) {
		const source = join(root.path, id);
		await mkdir(join(source, "sources", id), { recursive: true });
		await mkdir(join(source, "recipes"));
		await writeFile(join(source, "recipes", id + ".lock"), id);
		await writeFile(join(source, "sources", id, "metadata.json"), "{}");
		await report.add(id, source, release, { ...release, tag: "v2/@team", originals: { [id]: {} } });
	}
	report.fail("broken", new Error("missing ZIP @team\nprivate diagnostics"));
	assert.deepEqual(await readdir(output), ["updates"]);
	await report.finish(3);
	const body = await readFile(join(output, "report.md"), "utf8");
	assert.match(body, /2 updates available, 1 failed/);
	assert.match(body, /releases\/tag\/v2%2F%40team/);
	assert.match(body, /broken.*missing ZIP/);
	assert.doesNotMatch(body, /@team|private diagnostics/);
	assert.deepEqual((await readdir(join(output, "updates/recipes"))).sort(), ["mono.lock", "sans.lock"]);
	assert.deepEqual((await readdir(join(output, "updates/sources"))).sort(), ["mono", "sans"]);
});
