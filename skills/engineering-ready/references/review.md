# Engineering-readiness review

Inspect existing safeguards and report prioritized, evidence-backed gaps. This is a read-only alternative to setup, not an instruction to install tools or repair findings. Follow the skill's boundaries; do not execute its setup, documentation-alignment or remote-activation steps after reviewing.

## 1. Bound the review

- Use **full-project** scope for an explicit full review or an unqualified `review` request: inspect the project's engineering foundation, not every product feature or speculative future requirement.
- Use **affected-area** scope for implementation wrap-up or an explicit affected-area request: start from the accepted scope, changed paths and check results provided by the caller/user. Read relevant callers, tests, configuration and CI to understand the changed area's safeguards. Do not silently turn wrap-up into a full-project audit.
- If affected scope is absent or contradictory, ask for it before proceeding. Inspect current status/diffs to validate supplied context, but do not assume the entire dirty tree belongs to this implementation. Preserve other sessions' edits and distinguish inherited problems from change-related gaps where evidence permits.
- State mode, scope, exclusions and verification authorization before running checks. Reuse an existing authorization only where it clearly covers this review's commands and side effects; accepted implementation is not blanket permission for new operations.

## 2. Inspect existing safeguards

Read applicable project guidance and relevant decisions. Inspect source/test structure, documented commands, manifests and locks, hooks, CI and relevant security settings without exposing secrets. Use the existing stack and provider; do not grade against a fixed Python/GitHub checklist.

For the selected scope, assess:

- Whether actual build/test/lint commands match guidance and CI, and whether tests exercise real behavior rather than placeholders or suppressed failures.
- Whether hooks/CI enforce claimed checks, use locked tooling and appropriate permissions, and avoid credential exposure or privileged untrusted execution.
- Whether relevant dependency/secret/security checks fit the stack and their claimed coverage; distinguish configuration from observed enforcement.
- Whether documentation and approval boundaries match the actual workflow. Respect trunk-based development and manual commit/push; missing task branches or PRs are not automatically gaps.

In affected-area mode, inspect shared safeguards only to determine their effect on the accepted change. Mention an incidental serious issue with evidence, but do not widen the audit or repair it without a separate scope decision.

## 3. Verify only where authorized and safe

- Read command definitions before running them. A command called `test`, `check` or `lint` may write snapshots, coverage, caches, generated files, services or remote state. Do not assume it is read-only.
- Run only existing, authorized checks that preserve the target checkout and other sessions' work. Use disposable isolated copies and scratch output/cache locations where needed and supported; disclose that an isolated copy may not reproduce the original environment exactly.
- Do not install dependencies/tools, initialize hooks, run auto-fixes/formatters, update snapshots/locks, edit source/config/docs/tracking, switch branches, mutate the Git index, commit/push or change remote settings during review. Never stash/reset/clean the checkout to make a review possible.
- If a check needs missing dependencies, network access, shared resources or potentially mutating operations not already authorized, report the limitation and ask only if that verification is needed to conclude this review. Do not remediate as a workaround; otherwise finish with the check marked not run.
- Prefer supplied recent check evidence when applicable; identify its provenance and scope instead of presenting it as a new run. Report commands actually run, results, failures, and unavailable verification. A skipped check is not a pass; a passing local check does not prove remote enforcement.
- Exercise representative rejection cases only where authorized in disposable fixtures, never by breaking the target checkout. Do not use real credentials or publish remote artifacts to test safeguards.
- Recheck working-tree state after verification. If unexpected changes appear, report them and stop; do not automatically revert files whose ownership is unclear. Concurrent edits/tests can interfere even when this review does not intentionally write project files.

## 4. Report, then stop

Return a concise report:

1. **Scope:** full-project or affected-area, evidence inspected, exclusions and limitations.
2. **Prioritized gaps:** use `Tier | Gap / evidence / impact | Effort`. Rank A (first), B (next), C (can wait) by actual risk and value, omit empty tiers, and give rough hands-on ranges with assumptions/external waits explicit. Report no justified gaps when appropriate; do not invent work to fill tiers.
3. **Verification:** checks actually run or supplied, results, and what remains unverified. Separate confirmed defects from suspected risks and inaccessible settings.
4. **Disposition:** identify issues that prevent meeting the accepted scope's required gates versus non-blocking follow-ups. Explain the evidence for that distinction; the review does not grant user acceptance or mark work done.

Do not create tickets, update tracking/docs, install tools or fix findings as part of this report. Offer follow-up work for separate approval. An implementing caller may record non-blocking findings in its authoritative work source under its own approved workflow; this review only returns findings. If remediation is requested afterward, establish its scope and obtain explicit plan approval before leaving review mode. Stop on material new decisions instead of treating review or prior implementation acceptance as authorization.
