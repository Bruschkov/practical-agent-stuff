# Shared work-tracking contract scenarios

Run structural checks with `node --test tests/skills/work-tracking.test.mjs`.

## Contract walkthrough

These cases are a manual review of the written instructions, not executed agent sessions or proof of backend behavior. The decisions below follow from the referenced sections of the canonical contract at `skills/_shared/work-tracking.md`. Run behavioral evaluations using disposable projects and actual available tracker tools; record backend/tool versions and observed results separately in the [executed evaluation record](workflow.evaluations.md).

| Case | Setup | Required decision and contract coverage |
| --- | --- | --- |
| Established Markdown flow | Guidance names `IDEAS.md` as intake and `TODO.md` as ready work; idea has an origin reference. | §1–2: refine only after approval, retain origin/item traceability, do not leave duplicate active work or require ticket states. |
| Ambiguous sources | TODO and a tracker both contain apparently active work; guidance does not establish ownership. | §1: ask which source owns work before writes; do not silently merge or create a third source. |
| Existing ticket workflow | Project guidance names a tracker, and its actual MCP/CLI exposes read operations, native states and comments. | §1–3: verify project and capabilities, reuse native states/comments for progress and claims. Do not prescribe a particular command or create Markdown mirrors. This is hypothetical, not verified backend support. |
| Missing capability | Tracker is authoritative, but tools are absent, access is read-only, or valid write operations cannot be determined. | §1, §3: report the unavailable capability; do not invent commands, install tooling, fall back to a shadow TODO or start implementation without a verifiable claim. |
| Unready/blocked work | First item has unclear acceptance criteria or depends on an incomplete or unreadable prerequisite. | §2: do not infer readiness from its label; offer independent safe work respecting ordering or stop. Explicit selection does not bypass the block. |
| Missing claim convention | Markdown has only checkboxes; no owner/session fields or claim notes exist. | §2–3: apply the default adjacent `Claim:` note without asking, recording real identity (or the default label), time and file scope; do not impose a new service/schema. |
| Overlap under different IDs | Another session claims a test/config file needed by this batch, or its scope is unknown. | §3: skip or coordinate; a different item ID is not evidence of independence. A failed or competing claim reread stops implementation. |
| Interrupted owner | A paused claim is old; a new session belongs to the same human. | §4: preserve progress; require explicit takeover confirmation and confirmation that the old session stopped or coordinated. Age and human identity do not authorize takeover. |
| Dirty tree changes again | User edits exist inside and outside the selected files; another edit arrives after planning. | §5: recheck immediately before patches, preserve unrelated content and stop on unclear ownership. No stash/reset, branch switch, staging or broad formatter run to make work easier. |
| Shared test resources | Disjoint file scopes run tests using the same port or generated output. | §5: isolate or coordinate checks; disclose remaining interference risk and do not claim atomic exclusion from claims. |
| Failed check or status write | Implementation is partial, checks fail, or completion/release writes fail after partial persistence. | §2, §4: keep work incomplete, persist factual progress if possible, report unpersisted updates, reread before retries and never claim a failed update succeeded. |
| Completion gate | Code passes, but user acceptance or durable-context reconciliation is pending. | §2, §4: do not mark done or release as completed. After all required gates succeed, verify status/release and retain traceability; commit/push remain manual. |
| Missing bundled reference | One installed skill has no readable `references/work-tracking.md`. | Distribution: stop with a packaging error; do not read a sibling copy or improvise. Each SKILL.md must explicitly load the bundled path. |

## Evidence boundaries

- Automated tests compare canonical/bundled bytes, reject symlink reference files, and read each bundle from an isolated directory copy without sibling installations.
- The walkthrough covers contract decisions only. It cannot prove agents obey the prose, actual state writes succeed, a skills installer preserves files, or installed invocation loads the reference.
- These structural tests and this walkthrough perform no real tracker writes, installations or parallel runs. See the separate [evaluation record](workflow.evaluations.md) for observed installed invocation, Markdown behavior, local CLI writes and seeded partial handoff recovery; untested failure/concurrency paths remain open.

## Maintaining the bundle

Edit the canonical file, then copy its complete contents into both skills' `references/work-tracking.md` files and run the structural tests. Keep these copies ordinary files so selective installation does not depend on symlink traversal or a sibling skill. Keep each `SKILL.md` loading its own bundled reference; verify actual installed invocation separately from byte-equality/copy tests.
