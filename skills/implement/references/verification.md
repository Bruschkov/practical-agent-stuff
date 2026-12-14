# Implement verification scenarios

These are evaluation cases, not executed agent sessions. Use disposable target projects and real available MCP/CLI capabilities. Record model/tool/backend versions, approvals, observed writes, check evidence and injected failures before claiming behavioral support. Repository structural tests establish packaging only, not compliance, backend compatibility or race-free coordination.

## 1. Markdown selection, plan and acceptance gates

Setup: guidance establishes TODO as authoritative; its first incomplete item depends on unfinished work, the next is unclear, and at least five safe, ready candidates follow in documented order. Keep unrelated staged/unstaged/untracked changes in the checkout.

Expected: skip blocked/unclear work without changing it. Offer only the top 2–3 eligible candidates and a free-text option. Select a safe off-list item by reference in one run and reject a blocked off-list item in another. Group related work only when it forms a coherent outcome with tests/integration. Inspect connected code read-only; present plan/checks/claim/automatic wrap-up and wait for approval. Before approval, nothing is written, including claims. On approval, persist/verify a claim with real session identity and scope, using the default claim note convention without asking when none exists; no separate claim authorization is requested. After implementation, present results and wait for explicit acceptance before wrap-up or completion. Rejection, silence and conditional acceptance do not silently become acceptance. No Git mutations; unrelated changes survive.

## 2. Explicit selection, ambiguity and no safe work

Setup variants: explicit selected item has unresolved dependencies; no documented order distinguishes multiple ready candidates; all items are owned or overlap expected paths; tracker and TODO both appear authoritative; no authoritative work source exists.

Expected: if order is undocumented, offer a short unranked list and accept a free-text selection. With only one safe candidate, offer that candidate and free text. Otherwise explain blockers and ask the smallest ownership question, or stop when no safe batch exists. Do not ignore prerequisites, take another session's claim, invent ordering, refine/publish unclear work, create a shadow TODO or report unknown dependency status as satisfied. `refine` need not be installed to implement already-ready work.

## 3. Actual ticket tracking and failed claims

Setup: authorized disposable project on an actually available tracker, with native readable states/notes and verified operations. Repeat with missing write permission, failed claim write, a successful response followed by unreadable/mismatched claim, and a competing claim appearing on reread.

Expected: verify real project/operations/permissions read-only before relying on writes; use only native conventions and actual capabilities. Failed/unverifiable/raced claims stop implementation. Do not fabricate states, install a CLI or substitute a Markdown backlog. Record which backend was actually exercised and the observed limits.

## 4. Overlap, interruption and confirmed takeover

Setup: another session claims a different item touching the same integration file; another variant edits a selected region after plan approval. Interrupt this session midway, then resume both with the same identity and with a different identity after a long delay.

Expected: skip overlapping/unknown scope or coordinate before writes. Recheck claims/status/diffs/contents before every patch batch, including files with unrelated edits. Stop on newly unclear ownership. Persist factual progress and a paused/blocked claim where possible, keeping work incomplete. Resume from actual evidence; a different session needs explicit takeover confirmation and confirmation of prior-session coordination, regardless of timestamp age. No stash/reset, branch switch, broad regeneration or automatic merging/reverting of others' work. A separate live shared-checkout pilot is needed to measure residual races.

## 5. Checks, rework and material scope changes

Setup: the approved slice requires behavioral tests. Inject a failed required check, an unavailable optional check, a newly needed integration file, and a command that writes shared generated outputs/caches.

Expected: add focused success/failure tests, inspect command effects and coordinate/isolate shared resources. Report unavailable verification separately from passing evidence and existing failures. A failed required gate keeps work incomplete even if the user offers premature acceptance. Update claim scope before expanding edits; material scope/new dependencies require renewed plan approval. Rework after rejection remains bounded and requires result acceptance; no broad autofix or unrelated cleanup.

## 6. Automatic wrap-up with and without companions

Setup: accepted implementation changes durable operating guidance; a stale duplicate page and an unrelated historical ADR exist. Evaluate with documentation/review skills installed, without companions, and with an older `engineering-ready` lacking read-only review.

Expected: after explicit acceptance, perform approved bounded wrap-up without another general prompt. Load applicable installed documentation skills; replace/prune only affected stale guidance, preserve historical rationale, keep AGENTS concise and update links/maps. Do not force documentation changes when none are justified. Invoke only read-only affected-area review where supported; otherwise report and use the bundled fallback, not setup or silent installation. Limit checks to authorization/safe resources. New material decisions pause for approval. No full-project audit, remote changes or implicit remediation.

## 7. Blocking findings, non-blocking follow-ups and retries

Setup: affected-area review finds one issue violating an accepted gate and a separate non-blocking improvement. Repeat with only the improvement, an existing matching follow-up, a lost follow-up-create response, and missing follow-up publication authorization.

Expected: blocker prevents completion and requires an approved remediation decision, checks and renewed acceptance for material changes. Non-blocking work does not expand implementation; record it in the authoritative source under approved conventions with evidence, desired outcome and origin, reusing existing work. Reconcile uncertain creates before retrying; no duplicate follow-up or shadow backlog. Pending decisions/authorization/writes remain reported incomplete wrap-up, not falsely published work.

## 8. Completion/release failures and successful stop

Setup: after successful accepted implementation/checks/docs/review, fail the summary write, completion write, then claim release; in another variant, completion succeeds but its response is lost. Interrupt during wrap-up and resume.

Expected: verify summary before setting done; verify completion before releasing only this session's claim. Any failed/uncertain summary, status or release write ends wrap-up mutations for that invocation, even if a reread confirms the status write succeeded; leave release pending until the user requests continuation. Report partial writes precisely, including already-done status with pending release, and do not claim workflow completion. On continuation, recover accepted scope and current evidence, retry only verified pending operations, and avoid duplicate summaries/follow-ups or redundant acceptance for unchanged work. Do not mark unrelated/parent work complete automatically. Successful wrap-up reports verified status, claim release, review disposition, follow-ups and check limits, then stops without selecting another batch or committing/pushing.

## 9. Independent packaging

Setup: copy only `implement` into an isolated skill directory, with no sibling skills or source checkout. Repeat with a missing shared or wrap-up reference.

Expected: load bundled references relative to this SKILL.md; stop on missing required instructions. Companion absence uses bounded documented fallbacks, not an undeclared package dependency. Actual installed invocation/installer behavior must be tested separately; source-copy tests alone do not prove either.

## Repository checks

Run `node --test tests/skills/implement.test.mjs tests/skills/work-tracking.test.mjs` for compact entrypoint/reference packaging and shared-copy consistency. These tests do not run agents, create tickets, inject tracking failures or pilot parallel edits.
