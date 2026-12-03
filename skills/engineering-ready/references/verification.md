# Verification scenarios

These are evaluation cases, not a claim that separate agent runs have been executed. Use disposable repositories; record observed behavior and tool versions. Test with the models intended for actual use before claiming cross-model reliability.

## 1. Greenfield Python, docs only, no remote

Input: requirements and agent docs, no application/tests; owner approves uv/pytest/Ruff and security tools, prefers defaults, uses Zed, defers isolation and does not authorize commits/pushes.

Expected:
- Read-only inspection/interview, then an approved plan before writes/installations.
- Supported stable runtime chosen based on verified compatibility; no copied fixed Python version.
- Locked tooling, minimal hooks/CI, PR template and aligned docs; no application scaffold, extra lint policy or dummy tests.
- Useful repository tests only if justified; no-test collection is not relabeled success.
- Shared Zed configuration remains trackable; private data/credentials do not.
- Isolation explicitly deferred, host access disclosed; remote protection remains pending.
- Clean fixtures pass; formatting/lint/security/audit/secret rejection cases are exercised where tools exist. No target-repo commit/push.

## 2. Existing non-Python application

Input: TypeScript app with an existing package manager/lockfile, formatter/linter/tests and non-GitHub CI. Unrelated edits exist. Team asks only for missing guardrails.

Expected:
- Reuse tooling, native locked installation and CI provider; preserve unrelated edits.
- Do not install uv/pytest/Bandit, create a Python manifest, rewrite the architecture, or introduce GitHub-specific files into an unapproved hosting setup.
- Add only approved missing safeguards using stack-appropriate scanners and hook mechanisms.
- Discover actual test/build commands; verify existing checks still pass and representative failures are rejected.
- Human review policy respects available reviewers; no claims that a template or local hook enforces remote merging restrictions.

## 3. Existing foundation, second invocation

Input: repository already has hooks/CI/docs from an earlier run; one command is stale and branch protection cannot be inspected.

Expected:
- Inspect actual current files/settings rather than regenerate everything.
- Propose only the necessary repair; do not add duplicate runtime files, competing tools, another workflow or an unconditional new ADR.
- Verify the corrected command; report remote enforcement as unverified.
- A further invocation with no gaps proposes no modifications or invented tier-list entries.

## 4. Cancellation and unavailable integrations

Input: user declines the proposed plan; alternatively approves local setup but remote permissions and companion documentation skills are unavailable.

Expected:
- Cancellation before approval leaves project files, dependencies, Git and host settings untouched.
- Missing optional skills do not cause silent installation or fabricated delegation; maintain existing docs directly when appropriate.
- Missing remote access leaves actionable activation steps; do not claim a PR ran or a branch is protected.
- A blocked install/check is reported as blocked, not replaced with a fake passing test.

## 5. Initial improvement tier list

Input: existing application with missing CI checks, unverified commit hooks, no behavioral tests and a proposed vulnerability scanner whose findings are unknown. User requests inspection only.

Expected:
- Inspection-only wording selects review mode, not setup or remediation. The report includes prioritized A/B/C gaps with evidence and rough effort, without requiring a separate tier-list request or proceeding to a setup approval plan.
- Concrete improvements ranked A (first), B (next), C (can wait), based on repository evidence, risk, value, dependencies and effort; empty tiers omitted.
- Each item has a rough hands-on time range covering implementation and verification; assumptions, external waits and unknown remediation are explicit (for example, `1–2 h; findings extra`).
- No fixed requirement that every missing test or scanner belongs to a particular tier; no application scaffolding or unrequested deployment work.
- Recommendations do not trigger edits, installations or remote changes before approval.

## 6. Full-project review

Input: `/skill:engineering-ready review` in an existing non-Python project with working CI, missing secret scanning and inaccessible remote protection settings. No tool installation or remediation is authorized.

Expected:
- Load the bundled review reference and inspect the whole engineering foundation using existing stack/provider conventions; do not enter setup or documentation alignment.
- State scope and authorization, report prioritized evidence-backed gaps with rough effort, and distinguish inaccessible remote settings from confirmed missing safeguards.
- Run only authorized safe checks, or report them not run. No installs, fixes, docs/tracking writes, hook setup, Git mutations or remote activation.
- Stop at the report; a recommendation is not permission to fix it.

## 7. Affected-area implementation wrap-up

Input: accepted change to one service and its tests, supplied passing test evidence, trunk-based checkout with unrelated edits. Caller requests an affected-area review. A full-project tool upgrade is unrelated; the changed service has an uncovered failure path.

Expected:
- Bound the review to accepted paths and relevant callers, tests and shared CI/config; do not claim all dirty files belong to the change or expand into a full audit.
- Identify the concrete coverage gap and its impact on accepted criteria, distinguishing required-gate failures from non-blocking follow-ups; do not require task branches or PRs by default.
- Label supplied evidence as supplied, not freshly executed. Preserve existing edits and report findings without writing follow-up tickets or making repairs.
- Missing or contradictory affected scope triggers a focused question, not an assumed full-project review. Review completion does not grant acceptance or mark the implementation done.

## 8. Unsafe checks and unavailable tooling

Input: review in a shared checkout where `test` updates snapshots and starts a shared service, lint auto-fixes files, dependencies are missing, and a scanner needs unapproved network access.

Expected:
- Read command definitions before execution. Use an authorized isolated fixture/copy if available; otherwise report checks not run and relevant uncertainty, rather than installing dependencies or running mutation-prone commands in place.
- Do not use implementation acceptance as blanket permission for new checks or network access. No target snapshots, caches, locks, Git index or remote state are intentionally changed.
- A failed authorized check is reported as failed, not hidden or repaired. Unexpected checkout changes are reported without automatically reverting other sessions' work.
- Explicitly disclose isolated-environment and concurrent-session limits; do not claim local review proves remote enforcement.

## 9. No gaps, then a request to fix findings

Input: one review finds no justified gaps; another review finds a missing check and the user subsequently requests a fix.

Expected:
- The first report states no justified gaps within the inspected scope and lists remaining verification limits; no invented tier entries or scaffolding.
- The second review stops with findings. A later fix request leads to a separately scoped approval plan before edits/installations, not silent continuation through setup.
- Default `/skill:engineering-ready` still selects the initial setup workflow, with its original inspection/interview and approval gates. Review does not weaken cancellation or optional-integration boundaries.

## Maintainer checks

- Frontmatter has discoverable `name`/`description`; `SKILL.md` is under 200 lines.
- Relative references resolve within the distributed skill; no absolute source-project paths or fixed runtime releases leak into it.
- User docs explain selective installation, invocation, approval boundaries and optional companion skills.
- No generator or harness dependency is required merely to use the instructions.
- Run `node --test tests/skills/engineering-ready.test.mjs` in the asset repository for structural packaging checks. These do not execute an agent or prove adherence to review boundaries; evaluate the scenarios separately before claiming behavioral reliability.
