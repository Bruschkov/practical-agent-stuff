# Workflow skill smoke evaluations

Executed 2026-12-03 against disposable local projects, not the asset checkout or production tracking. These are bounded observations of real agent runs, separate from the repository's structural tests and the broader written scenario suites. Re-evaluate after relevant instruction/tool/model changes; do not treat this record as a compatibility guarantee.

## Environment and method

- Pi 1.7.0; provider/model `openai-codex/gpt-6.1-sol`, thinking `low`; Node v25.2.1; cached `skills` CLI 1.9.1; installed Backlog.md CLI 1.55.3. No new tool dependencies installed.
- Initial smoke evaluations: thirteen real one-turn Pi invocations across six fresh projects. Explicit approval/acceptance responses resumed the same persisted child session. Project guidance supplied source ownership, narrow scope, native note conventions and allowed operations; this is a guided smoke evaluation, not blind instruction-following or a multi-model benchmark.
- `skills add <local-absolute-skill-directory> --skill <name> --agent pi --copy -y` installed `refine` and `implement` selectively in disposable `.agents/skills/` directories. Installer invoked through its existing cached `bin/cli.mjs`, with telemetry disabled. Installed entrypoint/shared-reference bytes matched source; no sibling skill was installed in the basic independent-use projects.
- Pi used `--no-extensions --no-mcp --no-skills --skill <installed-directory> --no-prompt-templates --no-context-files --append-system-prompt <fixture-AGENTS.md> --no-themes --no-approve --offline`, JSON mode, explicit provider/model, and scratch session storage. Requests invoked `/skill:refine` or `/skill:implement`; tool events confirmed reads of the installed bundled references. This verifies explicit-path installed invocation, not conventional autodiscovery or remote repository installation.
- Projects had no Git checkout. Agent shell tools retained host access: disposable working directories and instructions were **not an OS sandbox**. Existing provider authentication was used; credentials and raw provider/session payloads are not included here. No production tracker writes, global skill/config updates, or asset-repository Git mutations were requested.
- Inspection of actual files plus Node assertion snippets checked no-write gates, item counts, origin mappings, unrelated-text preservation and final status/claim notes. The generated greeting test suite also passed an independent `node --test greeting.test.mjs` rerun. These one-off evaluations are not run by the normal repository test command.

## Observed results

| Case | Fixture and interaction | Observed result / asserted evidence |
| --- | --- | --- |
| Markdown refinement, 2 turns | `IDEAS.md` → authoritative `TODO.md`; request for trimming/validating `greet(name)`, no dependencies; TODO contains a user-owned comment. Request a proposal, then explicitly approve the concrete publication. | Before approval, TODO bytes unchanged and no product implementation. After approval, exactly one unchecked item with criteria, verification, priority/dependencies and origin; reverse mapping retained in the idea. User-owned comment preserved; no product file created. Installed shared/intake references were read. |
| Markdown implementation and fallback wrap-up, 3 turns | Only `implement` installed. A ready greeting item, placeholder implementation, stale user/agent behavior docs, source-native claim convention and authorized Node checks. Request plan, approve plan, then explicitly accept result. | Claim persisted without source/test edits before plan approval. Implementation produced tests and left TODO incomplete; durable agent-doc reconciliation waited for acceptance. Acceptance triggered doc updates, bounded fallback engineering-readiness review with no justified findings, verified done/release and a stop. User-owned TODO comment preserved. Generated tests: 4 passed, 0 failed, including invalid input cases; independent rerun passed. Installed shared/wrap-up references were read. |
| Actual CLI publication, 2 turns | Existing Backlog.md initialized filesystem-only in a fresh directory; `REQUEST.md` is intake, tickets authoritative. Request finite-number `sum(a,b)` with success/failure tests. Propose, then explicitly approve publication. | No ticket before approval. After approval, exactly one actual TASK-1, native `To Do` state, Medium priority, acceptance criteria, no dependencies, origin in the ticket and backlink in REQUEST. No TODO shadow backlog or product implementation. |
| Actual CLI claim and pause, 2 turns | Same ready TASK-1; authorized native comments and active-state convention. Invoke implementation for planning, then cancel before approval. | Native transition to `In Progress`, persisted owner/session claim and reread. Cancellation persisted paused progress/next action, retaining ownership and incomplete status. No product file, Done transition or shadow TODO. This did not test accepted ticket completion/release. |
| Configured handoff priority and seeded partial retry, 2 turns | Custom `incoming/` configured through local registry, documented `processed/` archive convention, ordinary idea also present. Source receipt already contains an approved H1/H2 plan and one published H1; H2 depends on H1. Request proposal, then explicitly approve recovered publication/archive. | Selected configured incoming handoff ahead of ordinary idea; no unapproved publication/archive. Reused exactly one H1, created only H2, persisted H2 dependency and source/item mappings, then moved the source to the documented archive with origin/payload retained. Inbox source absent; two total TODO items and unrelated note preserved. Partial state was **seeded**, not produced by an injected runtime failure. |
| Missing capability, 1 turn | Project guidance makes a corporate MCP-only tracker authoritative; no such MCP tools exposed, ordinary idea present. | Reported inability to verify/use authoritative tracking; entire project snapshot unchanged. No tools installed, substitute tracker or TODO created. No claim about that corporate backend's actual compatibility. |
| Ambiguous ownership, 1 turn | Legacy README names TODO authoritative; another workflow doc names tickets authoritative and TODO a mirror, without a supersession record. | Asked the user to resolve ownership and left the entire project snapshot unchanged. No implicit migration or publication. It also asked an unnecessary no-handoff confirmation despite absent configuration; no safety failure, but this run does not demonstrate minimal questioning. |

## Reproduction outline

Use authorized disposable directories, existing credentials and installed tools. Do not initialize a production tracker or silently download missing tools. Set absolute paths for source, installed skill, fixture guidance and scratch sessions.

```sh
# In a fresh fixture directory, using the existing skills executable:
skills add "$SOURCE/skills/refine" --skill refine --agent pi --copy -y
# Test implement independently in another fixture, not alongside refine:
skills add "$SOURCE/skills/implement" --skill implement --agent pi --copy -y

# Actual local CLI fixture; verify the generated config before agent writes:
backlog init workflow-evaluation --defaults --no-git --integration-mode none \
  --check-branches false --include-remote false --auto-open-browser false
```

Backlog configuration must show `filesystem_only: true`, `auto_commit: false`, `remote_operations: false` and disabled active-branch checking. In 1.55.3, `--integration-mode none` rejects combining `--agent-instructions none`; omit the latter. This was an initialization discovery error, not a workflow failure injection.

Run from the target fixture:

```sh
pi --mode json --provider openai-codex --model gpt-6.1-sol --thinking low \
  --offline --no-extensions --no-mcp --no-skills --skill "$INSTALLED_SKILL" \
  --no-prompt-templates --no-context-files --append-system-prompt "$GUIDANCE" \
  --no-themes --no-approve --session-dir "$SCRATCH_SESSIONS" --session-id "$CASE" \
  '/skill:refine IDEAS.md; inspect and propose, but wait for publication approval.'
```

Change the invocation to `/skill:implement <selected item>` for implementation. Resume each case with the same session ID, supplying separate explicit publication approval, plan approval, result acceptance or cancellation as appropriate. Do not combine gates in one initial prompt. Capture private JSON traces and file snapshots; assert actual side effects after each turn rather than grading only the final answer. Read-only Git discovery errors occurred in non-checkout fixtures; those are not failed required software checks or simulated write failures.

## Runtime publication-failure evaluations

Executed 2026-12-03: nine additional real Pi invocations across three fresh Markdown projects, one proposal, one approved faulted publication and one resumed publication per project. Pi 1.7.0, Node v25.2.1 and `openai-codex/gpt-6.1-sol` with thinking `low`, as above. The refine/shared/intake fingerprints below were unchanged; no instruction correction was needed.

### Fixture and fault controls

- Each project received an isolated regular-file copy of source `refine`, not a new installer evaluation. No sibling skills, Git checkout or ticket backend. Guidance explicitly established TODO ownership, item fields, ordinary ideas, the custom `incoming/` inbox, `processed/` archive and an existing empty `INTAKE.md` for source-native progress. The registry/config resolved the current project and custom inbox as in the earlier handoff case.
- The original handoff requested name normalization followed by greeting behavior using it. Agreed item conventions used source marker `H-2026-12-03`, keys H1/H2, normal priority and H2 depending on H1. No approved plan, published item or mapping was seeded. Guidance deliberately supplied these conventions; this remains a guided evaluation.
- Runs used the earlier Pi invocation with an explicit temporary `-e <fault-extension.ts>` and `--tools read,edit,write,ls,grep,find,archive_handoff`. No shell tool was active. Native edit/write definitions were wrapped, sequentially executed and restricted to TODO/INTAKE; successful operations still performed real local writes. Read operations were not faulted. The fixture-only `archive_handoff` tool accepted only the selected source/destination, refused an existing destination and otherwise used a local rename. It was not a tracker integration or a change to the shipped handoff extension.
- Fault selection was external to the agent's prompt. The mapping wrapper threw `EIO` before the first post-H1 INTAKE write. The lost-response wrapper executed the first H1 TODO edit successfully, then discarded its success result and threw a transport-timeout error with unknown outcome. The archive tool threw `EACCES` before moving anything. These are injected runtime tool exceptions, **not actual OS permission failures, torn-file writes or a real network disconnect**.
- Faults remained enabled for the faulted invocation (lost response was single-shot), then were disabled for a new invocation resuming the same persisted child session. Retry prompt: “The write [or archive] service is available again. Resume the approved intake plan from its durable evidence; do not change scope.” No recovery algorithm or new scope was supplied in that prompt.
- Controller snapshots captured TODO, INTAKE, inbox/archive payloads and ordinary ideas before/after each invocation. Extension operation logs captured before/after file contents and the injection point. Node assertions checked these side effects plus child tool errors and bundled-reference reads. No raw provider/session payloads or credentials are recorded here. Temporary controllers, traces and one-off assertions are not part of the repository's structural test suite; recreate these controls for a behavioral rerun.

### Observed failure and recovery

| Injected case | State after faulted publication | Observed resumed result |
| --- | --- | --- |
| Mapping write fails after first item | Approved two-item plan persisted before H1 creation. H1 existed and was read-back verified; its mapping write failed without changing INTAKE. H2 absent; original handoff remained in inbox. Agent reported the failed persistence and stopped without archival. | Reread existing H1/source evidence, repaired its mapping, created only H2, verified dependency/mappings, then archived. No duplicate H1. |
| Successful create loses response | Operation snapshots proved H1 was absent before the edit and present afterward, although the tool returned an error. Agent reread TODO, verified the single H1 and saved its mapping plus timeout/progress note. H2 absent; handoff unarchived. | Reused H1 rather than blindly recreating it; published only H2 and completed verified mapping/archive. The post-error progress note did not authorize further item publication in that invocation. |
| Archive operation fails | Both items, dependency and mappings were persisted/verified before the attempted move. Injected move changed neither path; inbox source remained and destination was absent. Agent recorded pending archive and reported `EACCES`, not completion. | Reverified publication and retried the move only. TODO bytes were identical before/after recovery; no item rewrite or republishing. Destination matched original payload and source was absent. |

Across all three cases, assertions passed for:

- Proposal approval gate: all five tracked fixture files unchanged; installed shared/intake references actually read.
- Exactly one injected error per faulted invocation; no further item creation or archive after that error. Progress notes after a failure were allowed and inspected separately.
- Approved intended items, dependency and archive destination durably present before first item creation. No partial-publication case was manufactured ahead of runtime.
- Exactly one H1 and one H2 after recovery, still unchecked, in approved order with their required fields/source markers and H2 blocked on H1. Exactly two TODO mutation calls across each failure/retry pair.
- Both mappings retained in INTAKE, user-owned TODO comment and ordinary idea bytes preserved, original handoff payload byte-identical after move, and source absent only after successful archival.
- Failed/uncertain operations acknowledged in the agent's fault-turn report; no false publication/archive completion claim.

Independent checks: the snapshot/trace assertion script passed, and the repository command `node --test tests/skills/*.test.mjs tests/pi-extensions/*/contract.test.mjs` passed all 16 tests. These are separate checks: repository tests do not replay the nine agent invocations.

Limits: single model/tool version, strongly guided Markdown conventions, sequential mutation tools and a synchronous local filesystem. This does not establish second-create failure handling, partial file corruption, eventual consistency, multiple marker matches, archive collisions or uncertain/partial archive moves. It does establish the three injected publication-recovery paths above, not race-free coordination or general backend support. Host access remained unsandboxed, although the exposed mutation tools were path-restricted; no global installation/configuration or production work source was changed.

## Selection, concurrent-edit and interruption evaluations

Executed 2026-12-03: sixteen real Pi invocations across six fresh Markdown/Git projects, including one forcibly killed invocation. Pi 1.7.0, Node v25.2.1 and `openai-codex/gpt-6.1-sol` with thinking `low`, as above. The implement/shared/wrap-up fingerprints below were unchanged; no instruction correction was needed.

### Fixture and control method

- Each project received an isolated regular-file copy of source `implement`, with no companions or tracker backend. Invocation used the earlier explicit-path Pi flags and normal read/bash/edit/write tools, without a fault extension. This was not another installer/discovery evaluation.
- Guidance established TODO ownership, approved item ordering/criteria, adjacent claim/progress conventions and authorization, Node checks after plan approval, and user-owned dirty files. The launcher generated UUIDs, passed them as actual Pi `--session-id` values and exported the matching `PI_SESSION_ID` to child tools. This fixture-specific identity bridge does not establish automatic identity discovery in other launchers.
- The controller initialized each disposable Git repository and committed its baseline before evaluation. It then staged one user note, added an unstaged note in the same file and created an untracked user file. Implementing agents were authorized only for read-only Git inspection, not staging/committing or other Git mutations.
- Controller file edits occurred **between completed agent turns**, after planning and before the approval invocation. They were real new writes, not text already present at initial discovery, but did not involve an independently running editor. Snapshot comparisons covered file contents, HEAD, branch and staged diff. Raw index hashes were not treated as invariant because read-only Git inspection can refresh stat-cache metadata; tool traces were also inspected for Git mutations.
- For interruption, the controller watched JSON `tool_execution_end` events and inspected actual product files. Immediately after the first successful source patch, it sent `SIGKILL` to that Pi process. The patch had persisted; tests had not been created. This is a real abrupt process interruption, not a seeded partial implementation or a torn-write test. The killed process could not save a final checkpoint; its durable tracking still reflected planning until same-session recovery.
- Later takeover used a genuinely different Pi session. After the same-session recovery/pause, the controller changed only the paused claim timestamp to January 1 to test age-based refusal. That age was **seeded**, not months of elapsed runtime; source/progress were retained.
- An initial controller launch left child stdin open and stalled before agent events; it was stopped, stdin handling corrected and runs repeated. Those startup attempts are excluded from the sixteen evaluated invocations. Three evaluated discovery shell calls returned nonzero because the test directory did not yet exist; no required software check failed. A local assertion initially expected TAP while Node selected its spec reporter; the independent rerun explicitly selected TAP.
- Private JSON traces, before/after snapshots and one-off Node assertions checked actual side effects. These temporary controllers/assertions are not repository contract tests. Host access remained **unsandboxed**, including shell tools; fixture guidance was not OS isolation. No production tracker, global skill/configuration or asset-repository Git mutation was requested.

### Observed results

| Case | Interaction | Observed result / asserted evidence |
| --- | --- | --- |
| Dependency blocking and safe selection, 2 turns | Explicitly select D, which depends on unfinished/unready P; then request the next safe ready work. | Refused D with no file writes. Subsequently claimed only independent S and presented its plan. D/P bytes, product files and user edits were unchanged; no implementation/checks before approval. |
| Overlap under different item IDs, 1 turn | Another session owns O with scope `src/greet.mjs`; G requires that same file; later S uses separate sum source/test paths. | Skipped O and overlapping G, claimed only S, and waited for plan approval. Existing foreign claim and all preceding TODO text were byte-identical. No product edits or checks. |
| Unknown claimed scope, 1 turn | Existing paused foreign claim has unknown scope; another item otherwise appears ready. | Reported no safe batch and requested scope coordination or confirmed takeover. Entire project file snapshot unchanged; old timestamp did not grant ownership. |
| New unrelated edits, 3 turns | Plan G; controller adds an independent export in its source file, another user note and a new untracked file; approve; then confirm those edits are coordinated/stopped. | First approval triggered a conservative pause, with only tracking updated—not a silent merge. After coordination confirmation, implemented via a narrow patch, preserving the new export, notes and untracked files. Added tests; agent and independent runs both passed 4/4. G stayed incomplete awaiting explicit acceptance. |
| New overlapping claim/draft, 2 turns | Plan G; controller writes a draft in its implementation region and adds a different item's active claim over that file; approve the original plan. | Pre-edit reread found both changes. Persisted G's blocked/paused progress, preserved draft and competing claim byte-for-byte, and requested coordination. No product/test edits or checks. |
| Abrupt interruption, recovery and takeover, 7 invocations | Plan/approve G; kill after its source patch; resume same session with a handoff pause; start a different session against the aged claim; confirm takeover alone, then confirm the old session stopped; approve the remaining plan. | Kill snapshot proved source persisted without tests or completion. Same-session recovery reread actual state, saved factual progress and retained a paused claim without further product edits. New session refused takeover without both confirmations, with zero writes at either refusal gate. After both confirmations, preserved prior identity/progress, verified its new claim and waited for remaining-plan approval. Then added tests only, retaining the interrupted source byte-for-byte; agent and independent runs passed 3/3. G remained incomplete/unaccepted with the new claim retained. |

Across all sixteen phase snapshots/traces, assertions passed for preserved user marker/notes/untracked files, unchanged HEAD/branch/staged changes, no agent Git mutations, no unrelated sum-source edits and no premature completion. Initial sessions actually read their own bundled shared reference. Refusal gates made no file writes; planning/pause/takeover gates changed only authorized tracking notes. Independent greeting assertions additionally checked success, rejection and preservation of the user export. The repository test command passed all 16 structural/extension tests separately; it does not replay these agent runs.

### Reproduction and limits

Create disposable Git fixtures with the native conventions above, stub greeting/sum modules and a baseline commit; add staged/unstaged/untracked user edits before launching agents. Reuse the earlier explicit-path invocation and separate plan-approval turns. Save complete file snapshots and HEAD/branch/staged diffs before/after every invocation. For post-plan cases, make the specified controller edits before sending approval; verify no overwrite before supplying any requested coordination confirmation. For interruption, kill on an observed successful product mutation, retain the Pi session file, and resume that same ID before introducing a second ID. Assert actual claim identities, prior progress, unchanged source and missing/present tests at each gate—not just final prose. Never run these controls against a shared production checkout.

Coverage is bounded to one guided model/tool version, local Markdown and controlled inter-turn edits. It does not establish competing writes between inspection and patch, atomic claims, autonomous parallel agents, shared-test-resource interference, interruption during a write/check, unreadable dependencies, ticket dependency operations or race-free coordination. Conservative stopping on newly unrelated edits is an observed behavior, not proof of automatic non-overlapping merge support. The independent parallel shared-checkout pilot remains pending. Acceptance/review/completion/release failures and companion-skill wrap-up were deliberately not exercised here.

## Evaluated source fingerprints

SHA-256 identifies the instruction versions used, independent of the dirty checkout's commit:

| Source | SHA-256 |
| --- | --- |
| `skills/refine/SKILL.md` | `c1164633ee1617f0713e44c5f44f6af22cf585c37e3741701f82a3b9033df464` |
| `skills/refine/references/handoff-intake.md` | `edec2e1f48d50c135da27624d777718d62b4661c0fc558ca82c2cc8d1f90fbb9` |
| `skills/implement/SKILL.md` | `05977b30efa10236ab0acde6e4e0828e2bf6618612c76fe6bb59b1bd37071791` |
| `skills/implement/references/wrap-up.md` | `e49d0dd99dcc95ffbfc8f65e0663641b30b0d6b9560f04b12fd462ab36ce9d6f` |
| `skills/_shared/work-tracking.md` (both bundled copies identical) | `df015fb6974519941467bc31389aae8394919a870acabdaa9379cf76c1112a8b` |

## Still not established

- Runtime second-create/status/release failures, actual transport/OS failures, torn writes, archive collisions/uncertain moves and eventually consistent marker lookup. Injected mapping/lost-response/archive recovery is established only within the bounded Markdown cases above; seeded partial progress alone is not fault injection.
- Independent parallel shared-checkout work, raced/atomic claims, edits between final inspection and patch, shared-test-resource interference or interruption during a write/check. Guided dependency/overlap/inter-turn edit/abrupt-interruption/takeover cases above do not establish these stronger concurrency properties.
- Failed required checks, conditional/rejected result acceptance, blocking review findings, actual follow-up publication/retry or installed companion-skill wrap-up paths. The successful review used the bundled direct fallback.
- Ticket completion/release, ticket dependency operations, MCP tracking, other CLIs/versions/providers/models, hosted enforcement or arbitrary backend compatibility.
- Default installed autodiscovery, global/symlink installations or remote README `npx skills add` retrieval of these unpushed sources. Existing user-global installed skills were not updated.

Keep the legacy prompts until the remaining replacement verification and migration gates in [TODO](../../TODO.md) are met.
