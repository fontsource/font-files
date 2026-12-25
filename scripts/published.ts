import { readdir, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import { parseArgs } from "node:util";

// Each scope advances only after its exact published version is readable.
type PublishedPackages = Record<string, { static?: string; variable?: string }>;

async function json(url: string) {
	const response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
	if (!response.ok) throw new Error(`${response.status}: ${url}`);
	return response.json();
}

export async function reconcilePublished(
	packages: Map<string, string>,
	previous: PublishedPackages,
	pendingOnly = false,
	expected: ReadonlySet<string> = new Set(),
	retryDelays: readonly number[] = [],
) {
	// Failed checks leave the last verified version in place; this is not a rebuild.
	const published = { ...previous };
	const failures: string[] = [];
	async function checkPackage(name: string, versionOnDisk: string) {
		const [scope, id] = name.split("/");
		const kind = scope === "@fontsource-variable" ? "variable" : "static";
		// A local version can skip a redundant check, never prove publication.
		if (pendingOnly && previous[id]?.[kind] === versionOnDisk) return;
		const response = await fetch(`https://registry.npmjs.org/${name}/latest`, {
			signal: AbortSignal.timeout(30_000),
		});
		// New local packages need not have been published yet.
		if (response.status === 404 && !expected.has(name)) return;
		if (!response.ok) throw new Error(`npm returned ${response.status}`);
		const pkg = await response.json();
		const version = pkg.version;
		if (
			pkg.name !== name ||
			typeof version !== "string" ||
			!/^\d+\.\d+\.\d+$/.test(version)
		)
			throw new Error("Invalid npm package identity");
		if (expected.has(name) && versionOnDisk !== version)
			throw new Error(`npm latest is ${version}, waiting for ${versionOnDisk}`);
		const verified = previous[id]?.[kind];
		if (verified === version) return;
		// Only the approved package tree can advance (or roll back) a v6 scope.
		if (
			Number.parseInt(version, 10) >= 6 ||
			(verified && Number.parseInt(verified, 10) >= 6)
		)
			throw new Error("V6 requires an approved release plan");
		const output = await json(
			`https://cdn.jsdelivr.net/npm/${name}@${version}/package.json`,
		);
		if (output.name !== name || output.version !== version)
			throw new Error("Invalid CDN package identity");
		// Updating one scope must preserve the other scope's independent version.
		published[id] = { ...published[id], [kind]: version };
	}

	let batch = packages;
	for (const [attempt, delay] of [0, ...retryDelays].entries()) {
		if (!batch.size) break;
		if (delay) {
			console.log(`Retrying ${batch.size} release checks in ${delay / 1000}s`);
			await sleep(delay);
		}
		// Workers share one iterator, limiting concurrent upstream checks to eight.
		const pending = batch.entries();
		const retry = new Map<string, string>();
		await Promise.all(
			Array.from({ length: 8 }, async () => {
				for (const [name, versionOnDisk] of pending) {
					try {
						await checkPackage(name, versionOnDisk);
					} catch (error) {
						if (expected.has(name) && attempt < retryDelays.length)
							retry.set(name, versionOnDisk);
						else
							failures.push(
								`${name}: ${error instanceof Error ? error.message : error}`,
							);
					}
				}
			}),
		);
		batch = retry;
	}
	return {
		published: Object.fromEntries(
			Object.entries(published)
				.sort(([a], [b]) => a.localeCompare(b))
				.map(([id, versions]) => [
					id,
					{
						...(versions.static && { static: versions.static }),
						...(versions.variable && { variable: versions.variable }),
					},
				]),
		),
		failures: failures.sort(),
	};
}

async function main() {
	const previous: PublishedPackages = JSON.parse(
		await readFile("metadata/published.json", "utf8"),
	);
	if (!Object.keys(previous).length)
		throw new Error("Expected a nonempty publication baseline");
	if (Object.values(previous).some(scopes => Object.values(scopes).some(version => Number.parseInt(version, 10) >= 6)))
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

if (import.meta.main) await main();
