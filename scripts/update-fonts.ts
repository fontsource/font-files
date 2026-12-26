import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { checkFamily } from "./check-family.ts";

const { positionals, values } = parseArgs({
	allowPositionals: true,
	options: {
		tag: { type: "string" },
		update: { type: "boolean" },
	},
});
if (positionals.length !== 1 || (values.tag !== undefined && values.update))
	throw new Error("Usage: mise run update-fonts <recipe> [--tag <tag> | --update]");

const tooling = process.env.FONTSOURCE_TOOLING;
if (!tooling) throw new Error("Set FONTSOURCE_TOOLING to the reviewed Fontsource checkout");
const { stageRelease } = await import(
	pathToFileURL(join(tooling, "packages/recipes/index.ts")).href
);
const result = await stageRelease(
	process.cwd(),
	positionals[0],
	values,
	(directory: string) => checkFamily(tooling, directory),
);
console.log(JSON.stringify(result, null, 2));
