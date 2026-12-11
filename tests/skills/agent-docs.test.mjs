import test from "node:test";
import assert from "node:assert/strict";
import { cp, mkdtemp, readFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const skillDir = path.resolve(import.meta.dirname, "..", "..", "skills", "agent-docs");

test("agent-docs: session maintenance is explicitly invocable and compact", async () => {
	const source = await readFile(path.join(skillDir, "SKILL.md"), "utf8");
	assert.match(source, /^---\nname: agent-docs\nuser-invocable: true\n/);
	assert.ok(source.split("\n").length < 200);
	assert.ok(source.includes("/skill:agent-docs update-context"));
	assert.ok(source.includes("(references/update-context.md)"));
});

test("agent-docs: isolated session workflow preserves lightweight bounded maintenance", async (t) => {
	const tempRoot = await mkdtemp(path.join(os.tmpdir(), "agent-docs-test-"));
	t.after(() => rm(tempRoot, { recursive: true, force: true }));
	const installedDir = path.join(tempRoot, "agent-docs");
	await cp(skillDir, installedDir, { recursive: true });
	const workflow = await readFile(path.join(installedDir, "references", "update-context.md"), "utf8");
	for (const requirement of ["leave files unchanged", "flag uncertain stale guidance", "Preserve historical ADRs", "Do not update work tracking", "Verify touched links", "No routine interview", "instead of the general skill output template"]) {
		assert.ok(workflow.includes(requirement), requirement);
	}
});
