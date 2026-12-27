import { cp, rename, writeFile } from "node:fs/promises";
import { join } from "node:path";

export interface Release {
	repository: string;
	tag: string;
	originals: Record<string, Record<string, string>>;
}

// Neither upstream tags nor errors are trusted Markdown. Keep full diagnostics in the log.
function label(value: string) {
	return value.replace(/[^a-zA-Z0-9._/+:-]/g, "?").slice(0, 80);
}

function releaseLink({ repository, tag }: Release) {
	const ref = encodeURIComponent(tag).replaceAll("(", "%28").replaceAll(")", "%29");
	return `[\`${label(tag)}\`](https://github.com/${repository}/releases/tag/${ref})`;
}

export class RecipeReport {
	readonly updates: string[] = [];
	readonly failures: string[] = [];
	private families = new Set<string>();

	private readonly directory: string;

	constructor(directory: string) {
		this.directory = directory;
	}

	private async copy(source: string, path: string) {
		await cp(join(source, path), join(this.directory, "updates", path), {
			recursive: true, force: false, errorOnExist: true,
		});
	}

	async add(key: string, source: string, accepted: Release, proposed: Release) {
		const families = Object.keys(proposed.originals);
		for (const family of families) {
			if (this.families.has(family)) throw new Error(`Duplicate update for ${family}`);
			this.families.add(family);
			await this.copy(source, join("sources", family));
		}
		await this.copy(source, join("recipes", `${key}.lock`));
		this.updates.push(`| ${key} | ${releaseLink(accepted)} | ${releaseLink(proposed)} | ${families.join(", ")} |`);
	}

	fail(key: string, error: unknown) {
		const message = error instanceof Error ? error.message.split("\n")[0] : "Check failed";
		// Strip runner paths and suppress subprocess commands and their arguments.
		const reason = message.startsWith("Command failed") ? "Family verification failed" :
			message.replaceAll(process.cwd() + "/", "").replace(/[^a-zA-Z0-9 ._/:,+=-]/g, "?").slice(0, 160);
		this.failures.push(`- \`${label(key)}\`: \`${reason}\``);
	}

	async finish(total: number, unchanged = 0) {
		const lines = [`Checked ${total} recipes. ${this.updates.length} updates available, ${this.failures.length} failed.`];
		if (unchanged) lines.push("", `Skipped replay for ${unchanged} recipes with unchanged GitHub release metadata.`);
		if (this.updates.length) lines.push("", "| Recipe | Current | Proposed | Families |", "| --- | --- | --- | --- |", ...this.updates);
		if (this.failures.length) lines.push("", "### Failed checks (not included)", "", ...this.failures);
		// The workflow uses report.md as the completion signal, even on partial failure.
		const temp = join(this.directory, "report.tmp");
		await writeFile(temp, lines.join("\n") + "\n");
		await rename(temp, join(this.directory, "report.md"));
	}
}
