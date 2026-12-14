# Shared work-tracking instructions

Use these instructions from both `refine` and `implement`. They define tracking and coordination, not a backend, a separate backlog-management skill, or permission to bypass the calling skill's approval gates.

## Distribution

- Maintain the canonical text at `skills/_shared/work-tracking.md` in the asset repository. Bundle identical regular-file copies at `refine/references/work-tracking.md` and `implement/references/work-tracking.md` within their respective skill packages.
- Each consuming `SKILL.md` must explicitly tell the agent to read `references/work-tracking.md`, resolved relative to that loaded skill's directory. Never resolve through the current project, a sibling installation, the asset checkout, or a fixed global path.
- A missing or unreadable bundled reference is a blocking packaging error. Report it; do not silently substitute remembered rules or install another skill.
- Reference-only directories are preparation, not invocable skills. Actual entrypoints and installed invocation must be verified when the skills are implemented.

## 1. Discover the authoritative source

Inspect read-only before choosing or writing work:

1. Read applicable project guidance (`AGENTS.md`, linked docs, README and relevant decisions). Look for an explicit source of truth, ownership boundaries, work ordering, state conventions, and configured handoff inbox.
2. Inspect existing work files and configuration, including `IDEAS.md`, `TODO.md`, and any documented ticket workflow. Determine whether files are authoritative work, inputs, exports, historical records, or mirrors; filenames alone do not decide ownership.
3. Inspect the tools actually available in this session. For an MCP/CLI tracker, verify the project identity, documented operations, readable work, valid states, and write permissions before relying on them. Use read-only help/schema/query operations where available; do not install tools, invent commands, or perform a trial write during discovery.
4. Summarize the selected source and supporting evidence. If guidance conflicts with actual configuration, multiple sources appear authoritative, ownership is unclear, or no source exists, ask the user to choose before creating or moving work. An explicit user selection must still be checked for project identity and conflicts.

Support either existing Markdown or ticket workflows; do not migrate them merely to suit these skills. In an established `IDEAS.md` → `TODO.md` workflow, treat ideas as input and publish only approved, refined work to TODO using existing conventions. Retain origin traceability rather than leaving two apparently active copies. If that convention is not established, propose it and obtain confirmation first.

Use a configured handoff inbox as intake, not automatically as a second backlog. Preserve its configuration and source references. Missing tracker access is not permission to create a Markdown shadow backlog. Report unavailable capabilities and ask how to proceed; separate verified reads from unverified or unavailable writes. Do not claim support for a backend that has not been exercised.

## 2. Interpret work using existing conventions

- Identify items by their existing IDs/URLs or Markdown file plus heading/item text. Do not require a new identifier scheme. Preserve source/idea/handoff references and resulting item references so retries can find already-created work rather than duplicate it.
- Treat work as ready only when its goal, boundaries and acceptance criteria are clear enough to implement and verify, material decisions are resolved, and the user has approved its publication. A checkbox or ticket label alone does not establish readiness.
- Record only actual dependencies. Follow documented order and explicit user selection, but never silently override an unmet prerequisite, active conflicting claim, or unresolved scope decision. Missing/unknown dependency status is not evidence that it is satisfied. Offer safe independent work or stop.
- Map readiness, active work, blocked progress and completion onto the source's actual states and fields. Do not invent ticket states or require new backend fields. Markdown checkboxes can stay incomplete while concise adjacent notes carry readiness, claims, blockers and progress.
- If claim/progress information has no established home, use the default work note convention in §3 without asking; state it in the plan. For other missing information, propose the smallest source-native note/comment convention and obtain agreement before adding it. Do not create a separate claims service, tracking database, or mandatory folder layout.
- Keep progress factual: completed scope, remaining scope, checks and results, blockers, relevant files, and next action. Distinguish proposed, approved, implemented, verified and user-accepted work; they are not interchangeable.
- Mark done only after explicit user acceptance, required checks and durable-context reconciliation succeed. Include the affected-area engineering-readiness review when required by `implement`; keep non-blocking findings as follow-up work rather than expanding the accepted batch. Do not impose commits, pushes, task branches or PRs as completion requirements unless the project/user actually requires them.

## 3. Claim before implementation

Claims are advisory coordination records, not atomic locks or proof that a checkout is safe. Use the authoritative source's existing assignment/comment/notes convention. If none exists, use this default without asking for agreement:

- Markdown: one indented note directly under the item, updated in place: `  - Claim: <state> · <session> · <time> · scope: <paths|unknown> · next: <action>`. `<state>` is `active`, `paused`, `blocked` or `released`. Add progress, checks and blockers as further indented `  - Progress: …` lines; leave the checkbox to mark completion.
- Ticket tracker: the tracker's native assignee and active state where they exist, plus a comment using the same `Claim: …` line. Do not invent states or fields.
- Session: a real available session identifier; otherwise a label `<agent>-<YYYYMMDD-HHMM>` from the claim time. Say which was used; do not present a label as a tool-provided identity.

Record enough to coordinate:

- Selected item or coherent batch references.
- Owner and session identity, as defined above.
- Expected file/directory scope, including tests, config and shared integration files; explicitly note unknown scope. An unknown scope cannot be assumed disjoint.
- Claim/update time with timezone, current progress/blockers, and the next action. A timestamp aids review; age alone never grants takeover permission.

Before claiming, reread dependencies and existing claims. Skip work claimed by another session and work with overlapping expected file scope, even under a different item ID. Choose another safe batch; if none exists, explain the conflict and stop. An explicit user request for conflicted work requires coordination or confirmed takeover, not silent claim replacement.

After writing a claim, reread it and nearby competing claims. If the write fails, cannot be verified, or reveals a race, stop before implementation and report the problem. A successful reread still cannot establish exclusivity. Inspect scope during planning; update the claim before edits that expand it. Material scope changes require renewed approval, and overlap requires coordination first.

## 4. Interrupt, resume, and release

- On interruption or failure, persist completed/remaining work, checks and failures, changed-file scope, blockers and next action. Leave work incomplete. Mark the claim paused/blocked using existing conventions; do not erase ownership and imply abandoned work is safe to take.
- Resume only after rereading the item, claim, dependencies and current working tree. Verify owner/session identity and reconcile recorded progress with actual files; do not assume earlier approval covers a changed plan.
- Treat a different session identity as a takeover, even for the same human owner. Obtain explicit user confirmation of takeover and that the previous session has stopped or coordinated its edits. Preserve prior progress/identity, then record the new owner/session and scope before editing. Never expire or steal a claim based only on elapsed time.
- Release the claim after successful completion/status verification, or on an explicitly coordinated relinquishment with remaining work documented. Release only this session's claim; retain useful progress and traceability. Do not clear another session's record.
- On failed progress, completion or release writes, report exactly what succeeded and what remains unpersisted. Keep the work visibly incomplete where possible; never report a failed status update as done. Before retrying, reread the source to detect partial success and avoid duplicate notes/items. Do not fabricate persistence when tracking is inaccessible.

## 5. Coordinate a shared checkout

- Before planning, inspect working-tree status and relevant diffs, including staged and untracked files. Record an observational baseline; do not save/reset/stash the checkout to manufacture a clean tree. Existing changes may belong to another session or the user, including changes inside selected files.
- Immediately before every edit or patch batch, reread claims and inspect current status/diffs and affected file contents against the last observation. Account for new files and deletions. If ownership or changes in the edit region are unclear, stop and coordinate; do not overwrite or automatically merge someone else's work.
- Preserve unrelated edits byte-for-byte, including in files this batch also touches. Use narrow patches against current content, not whole-file rewrites based on an old snapshot. Recheck the diff after edits; report unexpected overlap rather than trying to repair someone else's work.
- During parallel work, do not switch/create branches, change worktrees, stage/unstage, commit, push, pull, merge, rebase, reset, clean, stash, or make other shared Git mutations. Keep commit/push manual. Read-only Git inspection is allowed. Coordinate an explicit pause of parallel sessions before any separately authorized shared Git mutation.
- Check whether tests, formatters, generators, builds or installs write shared files, caches, ports or services. Prefer isolated scratch directories and narrowly scoped checks; coordinate unavoidable shared resources. Do not run broad autofixes or regenerate shared outputs across another session's scope.
- Report checks as observations of the current checkout, which may contain others' changes. Do not attribute every failure to this batch or every passing result solely to it. Recheck relevant files and tracking before reporting completion.

Disclose the limit: concurrent edits can occur between inspection and write, claims can race, and tests can interfere even with disjoint file scopes. These instructions reduce risk; they do not provide isolation or race-free coordination. Stop on observed conflicts instead of promising safety.
