import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { checkFamily } from "./check-family.ts";
import { toolingRoot } from "./tooling.ts";

const { positionals, values } = parseArgs({
	allowPositionals: true,
	options: {
		tag: { type: "string" },
		update: { type: "boolean" },
	},
});
if (positionals.length !== 1 || (values.tag !== undefined && values.update))
	throw new Error("Usage: mise run update-fonts <recipe> [--tag <tag> | --update]");

const { stageRelease } = await import(
	pathToFileURL(join(toolingRoot(), "packages/recipes/index.ts")).href
);
const result = await stageRelease(process.cwd(), positionals[0], values, checkFamily);
console.log(JSON.stringify(result, null, 2));
