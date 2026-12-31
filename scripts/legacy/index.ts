// Keep the v5 CLI's binary off the root PATH. Only its verifier is still used.
import { verify } from "@fontsource-utils/cli";

export async function verifyLegacy(legacy: string[]) {
	const errors: unknown[] = [];
	for (const font of legacy) {
		try {
			await verify({ font, ci: true, cwd: "fonts/other" });
		} catch (error) {
			errors.push(new Error(`${font}: ${error}`));
		}
	}
	if (errors.length) throw new AggregateError(errors, "Invalid v5 packages");
}
