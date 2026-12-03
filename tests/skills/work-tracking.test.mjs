import test from "node:test";
import assert from "node:assert/strict";
import { cp, lstat, mkdtemp, readFile, readdir, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const repoRoot = path.resolve(import.meta.dirname, "..", "..");
const canonicalPath = path.join(repoRoot, "skills", "_shared", "work-tracking.md");

for (const skill of ["refine", "implement"]) {
	test(`${skill}: bundled reference matches the canonical instructions`, async () => {
		const bundledPath = path.join(repoRoot, "skills", skill, "references", "work-tracking.md");
		assert.ok((await lstat(bundledPath)).isFile(), "Bundle a regular file, not a symlink");
		assert.equal(await readFile(bundledPath, "utf8"), await readFile(canonicalPath, "utf8"));
	});

	test(`${skill}: reference resolves in an isolated skill-directory copy`, async (t) => {
		const tempRoot = await mkdtemp(path.join(os.tmpdir(), "work-tracking-test-"));
		t.after(() => rm(tempRoot, { recursive: true, force: true }));
		const installedDir = path.join(tempRoot, "installed-skill");
		await cp(path.join(repoRoot, "skills", skill), installedDir, { recursive: true });

		assert.deepEqual(await readdir(tempRoot), ["installed-skill"], "No sibling or shared installation");
		const referencePath = path.resolve(installedDir, "references/work-tracking.md");
		assert.ok((await lstat(referencePath)).isFile());
		assert.equal(await readFile(referencePath, "utf8"), await readFile(canonicalPath, "utf8"));
		// Reference packaging only; no SKILL.md invocation or installer behavior is simulated.
	});
}
