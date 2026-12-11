# Session context maintenance

Run this workflow for `update-context`, `maintain after this session`, or a request to preserve this session's durable agent context. Invocation authorizes the bounded documentation edits below, not application changes, a full audit, migration, or documentation bootstrap.

1. Read existing `AGENTS.md` and relevant agent documentation, normally under `.agents/docs/`. Use the session's results and changed files to identify affected topics; do not scan unrelated parts of the project.
2. Reconcile only confirmed, durable, repo-specific knowledge. Replace outdated guidance rather than appending another version. Add nothing when existing docs already cover the result. If no durable change is warranted, leave files unchanged and report that briefly.
3. Prune affected docs: remove verified obsolete instructions, resolved temporary workarounds and duplicates; consolidate overlapping guidance. Delete a page only if it has no remaining useful content. Preserve valid constraints and rationale; flag uncertain stale guidance instead of deleting it.
4. Keep `AGENTS.md` concise and universal. Put detailed durable context under `.agents/docs/`, following existing project guidance. Create a focused page only for real session knowledge; do not create an empty documentation scaffold or reorganize existing docs as a side effect.
5. Preserve historical ADRs and the project's ADR lifecycle. Record already agreed decisions where appropriate; do not invent decisions or silently supersede accepted ADRs. Pause only the affected change if a material decision needs clarification.
6. Keep transient TODOs, scratch notes, session logs, generated dumps and secrets out of durable docs. Do not update work tracking or run refinement/implementation workflows.
7. Update the docs map, ADR index and inbound links when affected files move or are deleted. Verify touched links and command guidance against available code/configuration or checks actually run; label anything unverified. Do not run costly or state-changing checks merely to refresh context.
8. Report added, revised, consolidated or removed files and any verification limits or uncertain stale guidance in a few lines. Use this brief report instead of the general skill output template. No routine interview, approval ceremony or follow-up work when the evidence and scope are clear.
