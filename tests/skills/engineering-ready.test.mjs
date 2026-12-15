import test from "node:test";
import assert from "node:assert/strict";
import { cp, lstat, mkdtemp, readFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const skillDir = path.resolve(import.meta.dirname, "..", "..", "skills", "engineering-ready");

test("engineering-ready: setup and review remain discoverable in a compact entrypoint", async () => {
	const source = await readFile(path.join(skillDir, "SKILL.md"), "utf8");
	assert.match(source, /^---\nname: engineering-ready\ndescription: [^\n]*reviews? [^\n]+\nuser-invocable: true\n---/);
	assert.ok(source.split("\n").length < 200);
	assert.ok(source.includes("## Choose the mode first"));
	assert.ok(source.includes("## 1. Inspect"));
	assert.ok(source.includes("## 2. Interview and approve"));
	assert.ok(source.includes("## 3. Build the smallest approved foundation"));
	assert.ok(source.includes("(references/review.md)"));
});

test("engineering-ready: all entrypoint references resolve within an isolated package copy", async (t) => {
	const tempRoot = await mkdtemp(path.join(os.tmpdir(), "engineering-ready-test-"));
	t.after(() => rm(tempRoot, { recursive: true, force: true }));
	const installedDir = path.join(tempRoot, "installed-skill");
	await cp(skillDir, installedDir, { recursive: true });
	const source = await readFile(path.join(installedDir, "SKILL.md"), "utf8");
	const references = [...source.matchAll(/\]\((references\/[^)]+)\)/g)].map((match) => match[1]);
	assert.ok(references.includes("references/review.md"));
	assert.ok(references.includes("references/python.md"));
	assert.ok(references.includes("references/verification.md"));
	for (const reference of references) {
		const resolved = path.resolve(installedDir, reference);
		assert.ok(resolved.startsWith(installedDir + path.sep));
		assert.ok((await lstat(resolved)).isFile());
		assert.ok((await readFile(resolved, "utf8")).trim());
	}
	// Structural packaging only; this does not execute a skills installer or agent review.
});
