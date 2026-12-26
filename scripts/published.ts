import { readdir, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseArgs } from "node:util";

import { hasManifest, type PublishedPackages } from "./inventory.ts";
import { reconcilePublished } from "./reconcile.ts";

async function main() {
	const previous: PublishedPackages = JSON.parse(
		await readFile("metadata/published.json", "utf8"),
	);
	if (!Object.keys(previous).length)
		throw new Error("Expected a nonempty publication baseline");
	if (Object.values(previous).some(scopes => Object.values(scopes).some(hasManifest)))
		throw new Error("Legacy reconciliation only supports pre-v6 releases");
	const { values } = parseArgs({
		options: {
			out: { type: "string" },
			pending: { type: "boolean" },
			report: { type: "string" },
		},
	});
	const config = JSON.parse(await readFile("font-publish.json", "utf8"));
	const packages = new Map<string, string>();
	for (const directory of config.packages as string[]) {
		for (const entry of await readdir(directory, { withFileTypes: true })) {
			if (!entry.isDirectory()) continue;
			// Provider previews share the Google root with the legacy packages.
			if (join(directory, entry.name) === join("fonts", "google", "static") ||
				join(directory, entry.name) === join("fonts", "google", "variable")) continue;
			const pkg = JSON.parse(
				await readFile(join(directory, entry.name, "package.json"), "utf8"),
			);
			if (
				!pkg.name.startsWith("@fontsource/") &&
				!pkg.name.startsWith("@fontsource-variable/")
			)
				throw new Error(`Unexpected package scope: ${pkg.name}`);
			packages.set(pkg.name, pkg.version);
		}
	}
	// The pinned publisher reports accepted uploads before npm and the CDN converge.
	const expected = new Set<string>();
	if (values.report) {
		const report = JSON.parse(await readFile(values.report, "utf8"));
		for (const { name, bumpVersion } of report.published) {
			if (!packages.has(name) || packages.get(name) !== bumpVersion)
				throw new Error(`Publication report does not match checkout: ${name}`);
			expected.add(name);
		}
	}
	// Validate the report first: an accepted upload can lack catalog metadata
	// after a partial failure. Defer that scope without blocking its siblings.
	const catalog = JSON.parse(
		await readFile("metadata/fontsource.json", "utf8"),
	);
	let missingMetadata = 0;
	for (const name of packages.keys()) {
		if (!Object.hasOwn(catalog, name.split("/")[1])) {
			console.warn(`Deferred ${name}: missing legacy catalog metadata`);
			packages.delete(name);
			missingMetadata++;
		}
	}
	const { published, failures } = await reconcilePublished(
		packages,
		previous,
		values.pending,
		expected,
		// Allow npm staging to finish, then outlast jsDelivr's ten-minute negative cache.
		[60_000, 240_000, 660_000],
	);
	for (const failure of failures)
		console.warn(`Retained previous publication: ${failure}`);
	const output = values.out ?? join(tmpdir(), "fontsource-published.json");
	await writeFile(output, `${JSON.stringify(published, null, 2)}\n`);
	console.log(
		`${Object.keys(published).length} families written to ${output}; ${failures.length + missingMetadata} checks deferred`,
	);
}

await main();
