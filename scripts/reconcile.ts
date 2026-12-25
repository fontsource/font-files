import { setTimeout as sleep } from "node:timers/promises";
import { hasManifest, type PublishedPackages } from "./inventory.ts";

// Each scope advances only after its exact published version is readable.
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
		if (hasManifest(version) || hasManifest(verified))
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
