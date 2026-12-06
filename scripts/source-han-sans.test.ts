import { expect, test } from 'bun:test';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// Adobe 2.005R, commit 6c709ca72d3d7c46ab42ebecc1a26e7d69595a37.
// These are the single-font variable TTF and its upstream WOFF2, not the OTC.
test('Source Han Sans ships the verified Adobe desktop and web assets', () => {
	const id = 'source-han-sans-vf';
	const source = join(import.meta.dir, '../sources', id);
	const pkg = join(import.meta.dir, '../fonts/variable', id);
	const manifest = JSON.parse(readFileSync(join(source, 'metadata.json'), 'utf8'));
	expect(manifest.sourceFiles).toHaveLength(1);
	const ttf = readFileSync(join(source, manifest.sourceFiles[0].path));
	expect(ttf.readUInt32BE(0)).toBe(0x00010000);
	expect(createHash('sha256').update(ttf).digest('hex')).toBe(
		'23b20a0139e03981496b6e66bcb14263a517fd94624918289b8b988789a34a01',
	);

	for (const entry of ['index.css', 'wght.css']) {
		const css = readFileSync(join(pkg, entry), 'utf8');
		expect(css).toContain('font-weight: 250 900;');
		const path = css.match(/url\(['"]?(\.\/files\/[^)'"\s]+\.woff2)['"]?\)/)?.[1];
		if (!path) throw new Error(`${entry} does not reference a packaged WOFF2`);
		const web = readFileSync(join(pkg, path));
		expect(web.toString('ascii', 0, 4)).toBe('wOF2');
		expect(web.readUInt32BE(4)).toBe(0x00010000); // TrueType, not 'ttcf'
		expect(createHash('sha256').update(web).digest('hex')).toBe(
			'4a5c1b4f583e2c060ae9be79912eee48ee07fa74c899341ba6cf78926d7ec10b',
		);
	}
});
