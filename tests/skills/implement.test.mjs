import test from "node:test";
import assert from "node:assert/strict";
import { cp, lstat, mkdtemp, readFile, readdir, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const skillDir = path.resolve(import.meta.dirname, "..", "..", "skills", "implement");

test("implement: compact discoverable entrypoint links tracking, wrap-up and scenarios", async () => {
	const source = await readFile(path.join(skillDir, "SKILL.md"), "utf8");
	assert.match(source, /^---\nname: implement\ndescription: [^\n]+\nuser-invocable: true\n---/);
	assert.ok(source.split("\n").length < 200);
	for (const reference of ["work-tracking.md", "wrap-up.md", "verification.md"]) {
		assert.ok(source.includes(`(references/${reference})`));
	}
	const headings = [
		"## 3. Inspect and approve the plan, then claim",
		"## 4. Implement and verify interactively",
		"## 5. Obtain explicit result acceptance",
		"## 6. Wrap up, verify tracking and stop",
	];
	let previousIndex = 0;
	for (const heading of headings) {
		const index = source.indexOf(heading);
		assert.ok(index > previousIndex, `Missing or out-of-order stage: ${heading}`);
		previousIndex = index;
	}
});

test("implement: all references resolve without sibling skills or the source checkout", async (t) => {
	const tempRoot = await mkdtemp(path.join(os.tmpdir(), "implement-test-"));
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
	// Packaging only; no agent, installer, backend or wrap-up behavior is exercised.
});
