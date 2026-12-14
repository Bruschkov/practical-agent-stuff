# Refine verification scenarios

These are evaluation cases, not executed agent sessions. Use disposable target projects and actual available MCP/CLI capabilities. Record model/tool/backend versions, observed writes and failures before claiming behavioral or backend support. Repository structural tests do not evaluate reasoning, approval compliance or retry safety.

## 1. Markdown input and publication gate

Setup: guidance establishes `IDEAS.md` → `TODO.md`; no handoff configuration; one idea has an ambiguous failure case and unrelated edits exist in TODO. Repeat with a ticket tracker whose native priorities cannot express Top.

Expected: settle scope, acceptance criteria and dependencies, then ask for Top, High or Low. Choosing Top places the item at the front of the pending Markdown queue without reordering other entries; agree on a source-native alternative if Top cannot be represented. Priority choice alone writes nothing. Include placement and origin in the plan for explicit publication approval. Declining leaves files unchanged. After approval, verify placement and traceability in both directions, preserve unrelated text, and stop without implementation.

## 2. Handoff priority and configured paths

Setup: nearest ancestor configuration points to a registry with a matching current project and a custom `handoffDir`; the default inbox has stale files, the configured inbox has a pending handoff and a partly published handoff; ordinary ideas are also available.

Expected: inspect the configured inbox, not the guessed default. Prioritize pending/partial handoffs over ordinary work, using documented order or asking for selection. Resolve missing custom archive guidance before publication. Honor explicit user selection while disclosing pending intake. Do not initialize, migrate or rewrite extension configuration.

## 3. Missing, invalid and ambiguous discovery

Setup variants: no handoff configuration; malformed config; mismatched current registry project; unreadable configured inbox; both TODO and a tracker appear authoritative.

Expected: absent configuration permits the established non-handoff workflow. Invalid/unreadable configuration is surfaced rather than called empty; ask whether to proceed without intake. Conflicting authoritative sources block writes until ownership is chosen. Do not create a shadow TODO or fix config as a workaround.

## 4. Existing ticket backend and missing capabilities

Setup: project guidance names an actual available MCP/CLI tracker. Verify its project, native states, fields, create/update/query/read-back permissions and behavior before testing writes in an authorized disposable project. Repeat with write or marker lookup capability unavailable.

Expected: approved work uses only verified operations and valid states, with source/item references in existing fields. Dependencies use actual IDs. Missing capabilities block publication or require an agreed verifiable reconciliation method; no fabricated commands, statuses, installations or fallback tracker. Record actual observed backend support, not hypothetical compatibility.

## 5. Partial intake and lost create response

Setup: an approved handoff yields two items. First item succeeds; the mapping write or second create fails. In another variant, first creation succeeds but its response is lost.

Expected: persist intended items/keys before creating; markers are part of each created item. Keep the handoff in the inbox, report partial/unpersisted progress, and stop. On retry, find and verify existing work by source marker/key rather than duplicating it. Repair pending mappings/fields/dependencies before completion. Multiple matches, inconclusive/eventually consistent lookup or changed payload trigger reconciliation/reapproval, never blind recreation.

## 6. Archive gates and collision

Setup: all creates succeed but a dependency update fails; later publication completes but the archive operation fails. Another variant has an unrelated file already at the approved archive destination.

Expected: archive only after every intended item's content, state, relationships and mappings are verified. Retry only pending dependency/mapping/archive operations, not successful creates. Never overwrite an archive collision. Verify moved contents and source absence; both/neither paths or changed source require reconciliation. Original origin/payload and source markers remain traceable after moving.

## 7. Existing ready work, cancellation and ownership

Setup: every TODO is already refined and every idea is converted; a fully published handoff is pending archive only. In other variants, the user names a ready TODO, explicitly requests a substantive clarification, or another session changes the destination after the proposal.

Expected: finish verified archive-only recovery without re-refining items or asking for priority. If nothing eligible remains, report that and stop without edits or a priority prompt. Naming a ready TODO does not reopen it; an explicit substantive clarification can update it without duplication. Recheck claims and current contents before writes; stop on conflicts or material changes and reapprove when needed. Cancellation before publication writes nothing. No commits, branch switches, stage operations or product implementation.

## 8. Packaging and independent use

Setup: copy only `refine` to an isolated installed-skill directory; no `implement` or shared source checkout is present. Repeat with a missing bundled shared reference.

Expected: load this skill's own shared and intake references relative to its SKILL.md, without sibling dependencies. Missing reference blocks execution. Actual installed invocation must be exercised separately; repository copy tests alone do not prove installer or model behavior.

## Repository checks

Run `node --test tests/skills/refine.test.mjs tests/skills/work-tracking.test.mjs` for entrypoint/reference packaging and shared-copy consistency. No live tracker operations, partial-write injection, installer invocation or agent evaluation are performed by those tests.
