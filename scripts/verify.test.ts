import { expect, test } from "bun:test";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { selectPackages } from "./verify";

test("checks both directions of the mixed index without skipping a legacy sibling", async () => {
	const root = await mkdtemp(join(tmpdir(), "fontsource-mixed-"));
	async function write(path: string, value: unknown) {
		await mkdir(dirname(join(root, path)), { recursive: true });
		await writeFile(join(root, path), JSON.stringify(value));
	}
	try {
		await write("font-publish.json", { providerLayout: true, packages: ["./fonts/other/", "./fonts/variable/"] });
		await write("fonts/other/font/package.json", { name: "@fontsource/font", version: "5.2.0" });
		await write("fonts/fontsource/variable/font/package.json", {
			name: "@fontsource-variable/font",
			version: "6.0.0",
		});
		const index = "metadata/published.json";
		await write(index, { font: { static: "5.2.0" } });
		await expect(selectPackages(root)).rejects.toThrow("Unconfirmed package");
		await write(index, { font: { static: "5.2.0", variable: "6.0.0" } });
		await expect(selectPackages(root)).rejects.toThrow("Missing inventories");
		await write("metadata/artifacts/variable/font.json", {});
		expect(await selectPackages(root)).toEqual({ legacy: ["font"], mixed: true });
		await write("metadata/artifacts/static/font.json", {});
		await expect(selectPackages(root)).rejects.toThrow("Unexpected inventory");
		await write(index, { font: { static: "6.0.0", variable: "6.0.0" } });
		await expect(selectPackages(root)).rejects.toThrow("Missing packages");
	} finally {
		await rm(root, { recursive: true, force: true });
	}
});

test("finds migrated packages alongside flat siblings even after a legacy root empties", async () => {
	const root = await mkdtemp(join(tmpdir(), "provider-layout-"));
	async function write(path: string, data: unknown) {
		await mkdir(dirname(join(root, path)), { recursive: true });
		await writeFile(join(root, path), JSON.stringify(data));
	}
	try {
		await write("font-publish.json", {
			providerLayout: true,
			packages: ["./fonts/google/", "./fonts/variable/"],
		});
		await write("metadata/published.json", { abel: { static: "5.2.0", variable: "6.0.0" } });
		await write("fonts/google/abel/package.json", { name: "@fontsource/abel", version: "5.2.0" });
		const descriptor = { name: "@fontsource-variable/abel", version: "6.0.0" };
		await write("fonts/google/variable/abel/package.json", descriptor);
		await write("metadata/artifacts/variable/abel.json", {});
		expect(await selectPackages(root)).toEqual({ legacy: [], mixed: true });
		await write("fonts/fontsource/variable/abel/package.json", descriptor);
		await expect(selectPackages(root)).rejects.toThrow("Duplicate package");
		await rm(join(root, "fonts/fontsource"), { recursive: true });
		await write("fonts/variable/abel/package.json", descriptor);
		await expect(selectPackages(root)).rejects.toThrow("Unexpected provider package");
	} finally {
		await rm(root, { recursive: true, force: true });
	}
});
