# TODO

Build a TODO-first, backend-neutral refinement and implementation workflow. Source skills, guided Markdown evaluations and Backlog.md CLI completion/dependency checks are complete. Evaluation evidence and limits: `tests/skills/workflow.evaluations.md`.

Current batch implemented, awaiting result acceptance: the seven legacy prompt templates are removed, migration/installed-copy cleanup is documented, and retirement checks plus the full repository suite pass (19/19). The §5 retirement checkbox remains pending acceptance; the published-installation prerequisite is complete. Handoff configuration ergonomics remain deferred. Global/symlink installations and MCP tracking remain unverified; evaluation evidence and limits stay in `tests/skills/workflow.evaluations.md`.

## 1. Establish shared work-tracking instructions

- [x] Add a shared reference for `refine` and `implement`; ensure each installed skill can resolve it without assuming sibling installations.
- [x] Define discovery of the project's authoritative work source from project guidance, existing Markdown files, and available MCP/CLI capabilities. Support `IDEAS.md` → `TODO.md` and existing ticket workflows; ask when ownership is ambiguous, never silently duplicate work or invent tools/states.
- [x] Define readiness, dependencies, progress, completion, and traceability using the source's existing conventions. Keep this as instructions, not a backend framework or separate backlog-management skill.
- [x] Define claims with owner/session identity and expected file scope, including interruption, resumption, and confirmed takeover. Claims are advisory, not atomic locks.
- [x] Define shared-checkout coordination: skip claimed or overlapping work, recheck claims and working-tree changes before editing, preserve unrelated changes, and avoid branch switches/shared Git mutations during parallel work. Disclose that concurrent edits and tests can still interfere.

## 2. Add `engineering-ready review`

- [x] Add a read-only review mode to the existing skill: inspect current safeguards, verify where authorized, and report prioritized gaps. Do not install tools or fix findings without approval.
- [x] Support a full-project review on request and an affected-area review for implementation wrap-up; neither should silently expand into remediation.
- [x] Update user documentation and verification scenarios for both modes, preserving the existing initial-setup workflow.

## 3. Create `refine`

- [x] Discover the authoritative work source and configured handoff inbox. Prioritize pending incoming handoffs over ordinary ideas/unrefined tickets; revisit TODOs only when they need clarification.
- [x] Inspect relevant context, clarify interactively, and propose coherent work with scope, acceptance criteria, priority, and actual dependencies. Get approval before publishing ready work.
- [x] Write approved work into the existing Markdown or ticket workflow. Archive a handoff only after all intended work items are successfully created, retaining source/item traceability and avoiding duplicates when resuming partial intake.
- [x] Keep the existing handoff extension and configured inbox unchanged; no mandatory folder migration or configuration redesign.

## 4. Create `implement`

- [x] Discover and select the next coherent, ready, unblocked batch; respect explicit user selection, dependencies, claims, and file overlap. Stop if no safe work is available.
- [x] Claim selected work, inspect code and working-tree state, then present scope, approach, checks, stopping point, and blocking questions. Wait for plan approval.
- [x] Implement interactively within approved scope, preserving other sessions' edits. Run relevant checks and present results for explicit user acceptance.
- [x] After acceptance, automatically reconcile durable context using installed documentation skills where available, run the affected-area engineering-readiness review, update work status, and release claims. Verify any resulting changes; pause for new decisions or material scope changes rather than assuming acceptance covers them.
- [x] Mark done only after accepted implementation, required checks, and context reconciliation succeed. Persist blockers/progress on interruption or failure; report failed tracking updates honestly. Turn non-blocking review findings into follow-up work rather than expanding the batch.
- [x] Keep commit/push manual. Require neither task branches nor PRs; support the user's trunk-based, shared-checkout setup.

## 5. Verify and migrate existing entrypoints

- [x] Add shared-contract, engineering-readiness review, `refine` and `implement` scenario definitions plus structural packaging/reference checks. These are not executed agent/backend evaluations.
- [x] Run guided Markdown publication/implementation and local Backlog.md CLI discovery, publication, claim/state-write and pause evaluations; verify missing-capability and ambiguous-source refusal without claiming other backend support.
- [x] Exercise Markdown publication/plan/acceptance gates, custom-inbox handoff priority, seeded partial-intake recovery, preservation of fixed unrelated text, and successful automatic wrap-up via the bundled fallback.
- [x] Inject runtime partial-write, lost-response and archive failures; verify recovery without duplicate publication or premature archival. Verified injected Markdown mapping-write, lost-create-response and archive failures; evidence and coverage limits in `tests/skills/workflow.evaluations.md`.
- [x] Exercise dependency blocking, overlapping claims, concurrent unrelated edits and interruption/confirmed takeover. Passed guided Markdown/Git evaluations with controlled post-plan edits and actual process-kill recovery; evidence and limits in `tests/skills/workflow.evaluations.md`.
- [x] Exercise rejected/conditional result acceptance and failed required checks, completion writes and claim-release updates. Passed guided Markdown lifecycle/retry evaluations; evidence and coverage limits in `tests/skills/workflow.evaluations.md`.
- [x] Exercise blocking/non-blocking review findings, follow-up publication/retry and wrap-up through installed companion skills. Passed 21 guided Markdown invocations covering a blocking environmental gate, follow-up publication/reuse/approval/lost-response recovery and read-only review. Evidence and limits: `tests/skills/workflow.evaluations.md`.
- [x] Verify actual Backlog.md CLI completion, own-claim release and unfinished/missing/satisfied dependency handling. Evidence and limits: `tests/skills/workflow.evaluations.md`; MCP tracking remains unverified.
- [x] Pilot independent parallel work in one checkout, including competing claims, edits between inspection and patch, and shared-test-resource interference. Verified across 16 guided invocations; evidence and observed limits: `tests/skills/workflow.evaluations.md`. No race-free coordination claim.
- [x] Verify selective local `skills` copy installation, shared-reference resolution, and explicit-path invocation from disposable installed locations for each workflow skill independently.
- [x] Verify published remote installation and conventional Pi discovery: all six selective installs, all-skills install, independent workflow invocation and trusted/ignored project discovery passed. Updated README installation guidance; repository tests passed 16/16. Evidence and limits: `tests/skills/workflow.evaluations.md`. Existing user-global copies unchanged.
- [ ] Retire legacy prompts (replacement verification complete): delete all seven prompt templates: `backlog-from-requirement`, `backlog-from-handoff`, `backlog-start-task`, `todo_next`, `todo_create`, `update_todo`, and `update_context`. Use `refine` for work creation, `implement` for execution and wrap-up, and `agent-docs` for standalone context maintenance. Remove obsolete prompt installation/docs references; document cleanup of installed copies or symlinks. Keep no redundant prompt wrappers.

## Deferred

- [ ] Revisit handoff configuration ergonomics separately, potentially using one overarching registry under `~/Projekte/privat`; inspect existing discovery before proposing changes.
