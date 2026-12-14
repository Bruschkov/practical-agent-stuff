import test from "node:test";
import assert from "node:assert/strict";
import { cp, lstat, mkdtemp, readFile, readdir, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const skillDir = path.resolve(import.meta.dirname, "..", "..", "skills", "refine");

test("refine: compact discoverable entrypoint links the shared and intake workflows", async () => {
	const source = await readFile(path.join(skillDir, "SKILL.md"), "utf8");
	assert.match(source, /^---\nname: refine\ndescription: [^\n]+\nuser-invocable: true\n---/);
	assert.ok(source.split("\n").length < 200);
	assert.ok(source.includes("(references/work-tracking.md)"));
	assert.ok(source.includes("(references/handoff-intake.md)"));
	assert.ok(source.includes("(references/verification.md)"));
	const approvalIndex = source.indexOf("## 4. Obtain publication approval");
	const publicationIndex = source.indexOf("## 5. Publish and verify");
	assert.ok(approvalIndex > 0 && publicationIndex > approvalIndex);
});

test("refine: all references resolve without sibling skills or the source checkout", async (t) => {
	const tempRoot = await mkdtemp(path.join(os.tmpdir(), "refine-test-"));
	t.after(() => rm(tempRoot, { recursive: true, force: true }));
	const installedDir = path.join(tempRoot, "installed-skill");
	await cp(skillDir, installedDir, { recursive: true });
	assert.deepEqual(await readdir(tempRoot), ["installed-skill"]);
	const source = await readFile(path.join(installedDir, "SKILL.md"), "utf8");
	const references = [...source.matchAll(/\]\((references\/[^)]+)\)/g)].map((match) => match[1]);
	assert.equal(references.length, 3);
	for (const reference of references) {
		const resolved = path.resolve(installedDir, reference);
		assert.ok(resolved.startsWith(installedDir + path.sep));
		assert.ok((await lstat(resolved)).isFile());
		assert.ok((await readFile(resolved, "utf8")).trim());
	}
	// Packaging only; no agent, installer or backend publication is exercised.
});
