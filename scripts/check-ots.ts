import { execFileSync } from "node:child_process";
import { lstat, readdir } from "node:fs/promises";
import { resolve } from "node:path";

const [directory, ...extra] = process.argv.slice(2);
if (!directory || extra.length)
	throw new Error("Usage: mise run check-ots <directory>");
if (!(await lstat(directory)).isDirectory())
	throw new Error(`Expected directory: ${directory}`);

const entries = await readdir(directory, { recursive: true, withFileTypes: true });
let checked = 0;
for (const entry of entries) {
	if (entry.isDirectory()) continue;
	const path = resolve(entry.parentPath, entry.name);
	if (!entry.isFile()) throw new Error(`Expected regular file: ${path}`);
	if (!/\.(ttf|otf|woff2)$/i.test(entry.name)) continue;

	// OTS treats a second path as an output file, not another input.
	console.log(`Checking ${path}`);
	execFileSync("ots-sanitize", [path], { stdio: "inherit" });
	checked++;
}
if (!checked) throw new Error(`No TTF, OTF or WOFF2 files in ${directory}`);
