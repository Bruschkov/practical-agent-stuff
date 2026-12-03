# Automatic implementation wrap-up

Run only after explicit user acceptance of the implementation, within the approved plan's wrap-up scope. Reuse its accepted criteria, changed paths and check evidence; do not treat the whole dirty tree as this batch. Recheck claims and affected contents before each write, following the bundled shared instructions. Missing companion skills are not grounds to skip required gates or silently install tools.

## 1. Reconcile durable context

- Load installed `agent-docs` for broader agent-doc maintenance and `writing-agents-md` for root-entrypoint changes where applicable. Use installed `adr-skill` for ADR-worthy decisions and the project's ADR location/lifecycle. Read their instructions; do not assume slash-command examples are tools or bypass their approval gates.
- If companions are absent, maintain existing documentation directly: keep root `AGENTS.md` concise and universal; put task-specific operating guidance under the existing agent-docs location (default `.agents/docs/`). Follow existing ADR conventions, obtaining approval for material new decisions rather than manufacturing a decision record.
- Read affected guidance before editing. Replace outdated instructions; prune obsolete workarounds, duplication and resolved temporary notes. Consolidate overlap or delete pages with no useful content, updating inbound links/maps/indexes. Preserve still-valid rationale and historical ADRs; flag uncertain stale guidance instead of deleting it.
- Add only durable, repo-specific knowledge that helps future work. Keep actionable remaining work/status in the authoritative work source, not a session log in agent docs. Do not copy scratch notes, generated dumps or secrets. If nothing needs changing, record that assessment without forcing additions.
- Verify changed commands and relative links; otherwise explicitly flag unavailable verification. Recheck relevant checks if reconciliation changes executable behavior/configuration. Material changes to accepted behavior require renewed plan approval and acceptance, not silent wrap-up edits.

## 2. Run an affected-area engineering-readiness review

If `engineering-ready` is installed and provides read-only affected-area review, load it in that mode, supplying the accepted scope/criteria, this batch's changed paths, check results, exclusions and verification authorization. Do not run its default setup mode. If an installed version lacks this mode, report the limitation and use the bounded fallback below rather than installing/updating it.

Without a suitable installed review skill, perform the required review directly:

- Inspect the accepted change and relevant callers, tests, command definitions, config and CI for engineering safeguards: whether checks exercise actual behavior/failures, documented commands agree with execution, and relevant hooks/CI/dependency/security settings support their claimed gates. Do not impose a new stack, provider, task branch or PR workflow.
- Stay read-only and within the affected area. Use recent supplied check evidence where applicable, distinguishing it from new runs. Run only existing, authorized checks that preserve the checkout and others' work; use approved isolated scratch copies/output where needed. Missing dependencies, unsafe side effects or unavailable remote settings are verification limits, not permission to install or fix anything. Do not edit docs/tracking during the review itself.
- Report evidence-backed prioritized gaps, impact, rough effort and verification limits. Separate issues that prevent meeting accepted criteria/required gates from non-blocking improvements. Avoid speculative findings or a full-project audit. Check for unexpected working-tree changes; stop and coordinate rather than reverting them.

The review returns findings, not implementation acceptance or permission to remediate. Record which review path was used and its coverage limits; never claim an unavailable installed skill was invoked.

## 3. Dispose of findings without scope creep

- A finding that invalidates accepted criteria or a required gate blocks completion. Persist the blocker and ask for a remediation plan/decision; any material implementation change needs approval, checks and renewed user acceptance. Do not override a failing required check merely because the user accepted an earlier result.
- Record non-blocking findings as follow-up work using the approved source-native convention, with origin, evidence/impact, scope and a verifiable desired outcome. Search/read existing work before creating anything; reuse matching follow-ups and preserve source/item traceability on retries. If a create response is lost or lookup is inconclusive, stop for reconciliation rather than recreating. Do not invent tracker fields, shadow backlogs or implement the follow-up now.
- Publish only follow-ups covered by the plan's authorization and resolved enough to be actionable. If new decisions or publication approval are needed, propose the follow-up and pause that write for approval. Persist pending follow-up writes as incomplete wrap-up; report inaccessible tracking or uncertainty honestly rather than claiming they were created.

## 4. Verify completion and release

1. Recheck the accepted implementation, required check results, doc reconciliation and review disposition against current relevant files, dependencies and claims. Resolve unexpected changes before asserting completion. A passing run predating a behavior change is not current evidence.
2. Persist a concise completion summary in the authoritative source: accepted outcome, this batch's changed paths, check evidence/limits, doc changes or no-change assessment, review path/findings, follow-up references and acceptance. Use existing states/notes; do not add mandatory backend fields. Verify the summary before marking each selected item done; do not complete unrelated items or parent work whose criteria remain unmet.
3. Write and reread the completion state. Only after confirmed completion, release this session's claim using the agreed convention, retaining useful progress/traceability, then reread the release. Claims are still advisory; do not clear another session's claim or imply exclusivity.
4. If any summary, status or release write fails or has an uncertain response, stop this invocation's wrap-up mutations. Read-only reconciliation may establish what persisted, but even confirmed partial success does not authorize the next write or claim release in the same invocation. Report verified effects and pending operations, including already-done status with release pending, then wait for the user to request continuation. Do not pretend a compensating write succeeded. On continuation, reread state and retry only pending operations; do not duplicate summaries/follow-ups, repeat implementation or require acceptance again for unchanged already-accepted work.

On interruption at any stage, persist progress, checks, accepted scope, remaining wrap-up steps, blockers and next action where possible. Keep the claim paused/blocked unless relinquishment is coordinated. Resume by verifying actual files/tracking and ownership; another session requires confirmed takeover under the shared rules. Reapprove material changes, not routine retry of verified pending writes.

Report results and stop: no automatic next batch, commits, pushes, staging, branch/worktree changes, remote activation or review remediation.
