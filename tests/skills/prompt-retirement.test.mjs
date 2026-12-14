import test from "node:test";
import assert from "node:assert/strict";
import { lstat, readFile } from "node:fs/promises";
import path from "node:path";

const repoRoot = path.resolve(import.meta.dirname, "..", "..");
const retiredPrompts = [
	"backlog-from-requirement",
	"backlog-from-handoff",
	"backlog-start-task",
	"todo_next",
	"todo_create",
	"update_todo",
	"update_context",
];

test("legacy prompts: templates are absent and replacements have migration guidance", async () => {
	const readme = await readFile(path.join(repoRoot, "README.md"), "utf8");
	for (const name of retiredPrompts) {
		// lstat also detects dangling symlinks left as accidental wrappers.
		await assert.rejects(lstat(path.join(repoRoot, "prompts", `${name}.md`)), { code: "ENOENT" });
		assert.ok(readme.includes(`\`/${name}\``), `Missing migration guidance for ${name}`);
	}
	for (const name of ["refine", "implement", "agent-docs"]) {
		assert.ok(readme.includes(`/skill:${name}`));
		assert.ok((await lstat(path.join(repoRoot, "skills", name, "SKILL.md"))).isFile());
	}
	for (const location of ["~/.pi/agent/prompts/", ".pi/prompts/", "~/.pi/agent/settings.json", ".pi/settings.json"]) {
		assert.ok(readme.includes(location), `Missing cleanup location: ${location}`);
	}
	assert.ok(readme.includes("/reload"));
	// Structural migration checks only; no installed user files are touched.
});
