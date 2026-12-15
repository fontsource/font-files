import { afterEach, expect, spyOn, test } from "bun:test";
import { reconcilePublished } from "./published";

let request: ReturnType<typeof spyOn>;
afterEach(() => request?.mockRestore());

test("release checks only missing or stale scopes and retries deferred versions", async () => {
	const packages = new Map([
		["@fontsource/font", "5.2.1"],
		["@fontsource-variable/font", "5.2.1"],
		["@fontsource/new", "5.2.1"],
	]);
	const previous = { font: { static: "5.2.1", variable: "5.2.0" } };
	request = spyOn(globalThis, "fetch").mockImplementation(async (input) => {
		// npm and the CDN can both serve a placeholder before the first release is visible.
		if (String(input).includes("@fontsource/new"))
			return Response.json({ name: "@fontsource/new", version: "0.0.0-stage" });
		return new Response(null, { status: 429 });
	});
	const first = await reconcilePublished(packages, previous, true);
	expect(first.published).toEqual(previous);
	expect(request).toHaveBeenCalledTimes(2);
	request.mockImplementation(async (input) => {
		const name = [...packages.keys()].find((key) =>
			String(input).includes(key),
		);
		return Response.json({
			name,
			version: name === "@fontsource/font" ? "5.2.2" : "5.2.1",
		});
	});
	const retry = await reconcilePublished(packages, first.published, true);
	expect(retry.published).toEqual({
		font: { static: "5.2.1", variable: "5.2.1" },
		new: { static: "5.2.1" },
	});
	request.mockClear();
	await reconcilePublished(packages, retry.published, true);
	expect(request).not.toHaveBeenCalled();
	const audit = await reconcilePublished(packages, retry.published);
	expect(audit.failures).toEqual([]);
	expect(audit.published.font.static).toBe("5.2.2");
});

test("waits for this release's npm tag and CDN without rechecking verified scopes", async () => {
	const name = "@fontsource/font";
	const sibling = "@fontsource-variable/font";
	const packages = new Map([
		[name, "5.2.1"],
		[sibling, "5.2.1"],
	]);
	const versions = ["0.0.0-stage", "5.2.0", "5.2.1", "5.2.1"];
	request = spyOn(globalThis, "fetch").mockImplementation(async (input) => {
		const url = String(input);
		if (url.includes(sibling))
			return Response.json({ name: sibling, version: "5.2.1" });
		if (url.endsWith("/latest"))
			return Response.json({ name, version: versions.shift() });
		if (versions.length) return new Response(null, { status: 404 });
		return Response.json({ name, version: "5.2.1" });
	});
	const result = await reconcilePublished(
		packages,
		{ font: { static: "5.2.0" } },
		true,
		new Set(packages.keys()),
		[0, 0, 0],
	);
	expect(result.published.font).toEqual({ static: "5.2.1", variable: "5.2.1" });
	expect(result.failures).toEqual([]);
	expect(request).toHaveBeenCalledTimes(8);
});

test("stops waiting and preserves the prior scope when a reported release stays unavailable", async () => {
	const packages = new Map([
		["@fontsource/font", "5.2.1"],
		["@fontsource/unpublished", "5.2.0"],
	]);
	const previous = { font: { static: "5.2.0" } };
	request = spyOn(globalThis, "fetch").mockImplementation(
		async () => new Response(null, { status: 404 }),
	);
	const result = await reconcilePublished(
		packages,
		previous,
		true,
		new Set(["@fontsource/font"]),
		[0],
	);
	expect(result.published).toEqual(previous);
	expect(result.failures).toEqual(["@fontsource/font: npm returned 404"]);
	expect(request).toHaveBeenCalledTimes(3);
});

test("promotes independently verified packages and retains failures", async () => {
	request = spyOn(globalThis, "fetch").mockImplementation(async (input) => {
		const url = String(input);
		if (url.includes("/unpublished/"))
			return new Response(null, { status: 404 });
		if (url.includes("/broken/") || url.includes("/missing-manifest/")) {
			if (url.endsWith("/latest"))
				return Response.json({
					name: `@fontsource/${url.includes("/broken/") ? "broken" : "missing-manifest"}`,
					version: "6.0.0",
				});
			return new Response(null, { status: 502 });
		}
		if (url.includes("/v1/packages/"))
			return Response.json({
				id: "font",
				kind: "variable",
				version: "6.0.0",
				manifest: {},
				metadata: {},
			});
		return Response.json({
			name: url.includes("@fontsource-variable")
				? "@fontsource-variable/font"
				: "@fontsource/font",
			version: url.includes("@fontsource-variable") ? "6.0.0" : "5.2.0",
		});
	});
	const result = await reconcilePublished(
		new Map([
			["@fontsource/font", "5.2.0"],
			["@fontsource-variable/font", "6.0.0"],
			["@fontsource/broken", "6.0.0"],
			["@fontsource/missing-manifest", "6.0.0"],
			["@fontsource/unpublished", "5.2.0"],
		]),
		{ broken: { static: "5.1.0" }, removed: { variable: "5.0.0" } },
	);
	expect(result).toMatchInlineSnapshot(`
{
  "failures": [
    "@fontsource/broken: 502: https://api.fontsource.org/v1/packages/broken/static/6.0.0",
    "@fontsource/missing-manifest: 502: https://api.fontsource.org/v1/packages/missing-manifest/static/6.0.0",
  ],
  "published": {
    "broken": {
      "static": "5.1.0",
    },
    "font": {
      "static": "5.2.0",
      "variable": "6.0.0",
    },
    "removed": {
      "variable": "5.0.0",
    },
  },
}
`);
});
