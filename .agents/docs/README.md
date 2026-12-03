# Agent Docs

Repo operating manual for future coding agents.

## Read when
- Starting work in this repo.
- Adding or changing skills, prompt templates, Pi extensions, tests, or agent docs.

## Map
- Root entrypoint: [`../../AGENTS.md`](../../AGENTS.md)
- ADR index: [`decisions/README.md`](decisions/README.md)
- Repo overview and install notes: [`../../README.md`](../../README.md)
- Engineering-readiness skill: [`../../skills/engineering-ready/SKILL.md`](../../skills/engineering-ready/SKILL.md) — approved setup or read-only full-project/affected-area review; review workflow, Python reference and evaluation scenarios bundled within the skill.
- Backlog handoff extension docs: [`../../pi-extensions/backlog-handoff/README.md`](../../pi-extensions/backlog-handoff/README.md)
- Refinement skill: [`../../skills/refine/SKILL.md`](../../skills/refine/SKILL.md) — standalone handoff-first refinement with approval, source/item traceability and partial-publication recovery; intake instructions and evaluation scenarios are bundled.
- Implementation skill: [`../../skills/implement/SKILL.md`](../../skills/implement/SKILL.md) — standalone ready-batch implementation with advisory claims, approval/acceptance gates and bounded automatic wrap-up; fallback procedures and evaluation scenarios are bundled.
- Shared work-tracking contract: [`../../skills/_shared/work-tracking.md`](../../skills/_shared/work-tracking.md) — backend-neutral instructions bundled independently with each workflow skill.
- Contract scenarios: [`../../tests/skills/work-tracking.scenarios.md`](../../tests/skills/work-tracking.scenarios.md).
- Executed workflow evaluations: [`../../tests/skills/workflow.evaluations.md`](../../tests/skills/workflow.evaluations.md) — guided tracking/recovery, independent shared-checkout pilot and installed-companion review/follow-up evidence; instruction fingerprints, reproduction and coverage limits.
- Remaining workflow work: [`../../TODO.md`](../../TODO.md) — verification, migration and deferred work.
- Backlog handoff example: [`../../pi-extensions/backlog-handoff/examples/generic-fullstack/README.md`](../../pi-extensions/backlog-handoff/examples/generic-fullstack/README.md)

## Rules / workflow
- Keep root `AGENTS.md` short; put repo-specific agent guidance here. Distributable skill instructions belong in their skill packages.
- Devflow is retired. Its deprecated ADRs are historical, not constraints on the new skills. Do not restore controller or package-local Backlog.md requirements from those records.
- Update this map when adding/removing docs. Preserve historical ADRs; use `.agents/docs/decisions/` for new records and pass that directory to `adr-skill`.
- Verify changed commands before documenting them, or mark unverified.
- Do not store secrets, scratch notes, generated dumps, or generic framework advice.

## Workflow skill maintenance
- Edit the canonical contract, then copy it into both `skills/refine/references/work-tracking.md` and `skills/implement/references/work-tracking.md`. Use identical regular files, not cross-skill symlinks. Run `node --test tests/skills/work-tracking.test.mjs` to detect drift and check isolated-directory resolution.
- Each consuming skill must explicitly load its own bundled reference relative to its loaded `SKILL.md`. Neither skill requires the other or the source checkout. Separately installed versions do not synchronize automatically; repository equality tests cannot prevent installed-version skew.
- When changing implementation wrap-up, keep installed-companion and bounded fallback paths aligned; neither may skip acceptance, reconciliation or read-only affected-area review gates. Keep their evaluation cases in the skill's bundled scenarios, not in this operating manual.
- Keep structural checks, written scenarios and executed evaluations distinct. Record behavioral evidence with instruction fingerprints, model/tool/backend versions, actual side effects and explicit limits in the evaluation record. For companion routing, verify actual installed-reference reads rather than inferring invocation from the final report. Retain failed evaluations alongside separately identified corrected-instruction reruns; assertions confirming a known failure do not make that run a pass. Do not infer general backend or concurrency support from guided checks.
- For recovery evaluations, assert persisted state after actual failure and retry; distinguish seeded state, injected tool errors and real process/OS/network failures. In Git fixtures, verify HEAD, branch, staged content and unrelated files; raw index hashes can change from read-only stat-cache refresh.
- For concurrency evaluations, verify overlapping live processes with distinct session identities; distinguish workflow participants from direct editor/checker peers and record scheduling-barrier placement. Inter-turn controller edits are not independent concurrency; barriers before tool execution do not test filesystem-internal write races. Exact-match refusal and isolated-check recovery do not establish atomic claims, arbitrary-write safety or race-free coordination.

## Verification
- Run the full test command in [`AGENTS.md`](../../AGENTS.md). The handoff harness requires the globally installed `@earendil-works/pi-coding-agent` package, resolved via `npm root -g`; skill-reference tests use only Node built-ins.
- Check links after doc changes: inspect all relative links in touched markdown.
