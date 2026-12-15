# Agent Assets

Catch-all repo for versioned Pi assets.

Contains reusable but loosely related:
- skills
- extensions

Not meant as one bulk-installable package. Pieces used selectively.

## Planning
- [TODO](TODO.md) — workflow progress and deferred work; `refine`, `implement`, shared tracking instructions and engineering-readiness review mode are published and have bounded installation/workflow verification. Legacy prompts are retired; see [migration guidance](#legacy-prompt-migration).

## What lives here
- `skills/writing-agents-md/` — skill for writing/reviewing `AGENTS.md`
- `skills/agent-docs/` — skill for initializing/maintaining `.agents/docs/` and ADR placement
- [`skills/project-init/`](skills/project-init/SKILL.md) — inspect and clarify project intent before confirmed documentation initialization through installed `agent-docs`
- [`skills/engineering-ready/`](skills/engineering-ready/SKILL.md) — establish an approved engineering foundation or review existing safeguards read-only, across the full project or an implementation's affected area
- [`skills/refine/`](skills/refine/SKILL.md) — clarify handoffs/ideas into approved TODO items or tickets, preserving the project's existing tracker and handoff configuration
- [`skills/implement/`](skills/implement/SKILL.md) — implement a ready, coherent batch with claims, plan approval, user acceptance and automatic bounded wrap-up
- [`pi-extensions/backlog-handoff/`](pi-extensions/backlog-handoff/README.md) — cross-project backlog handoffs
- `pi-extensions/block-commands.ts` — block configured shell commands

## Skill installation
The `skills` CLI scans the repo for directories containing `SKILL.md`. `--skill` selects by frontmatter `name`, not by path.

List available skills:

```bash
npx skills add Bruschkov/practical-agent-stuff --list
```

Install all skills:

```bash
npx skills add Bruschkov/practical-agent-stuff
```

Install one skill:

```bash
npx skills add Bruschkov/practical-agent-stuff --skill "agent-docs"
npx skills add Bruschkov/practical-agent-stuff --skill "writing-agents-md"
npx skills add Bruschkov/practical-agent-stuff --skill "project-init"
npx skills add Bruschkov/practical-agent-stuff --skill "engineering-ready"
npx skills add Bruschkov/practical-agent-stuff --skill "refine"
npx skills add Bruschkov/practical-agent-stuff --skill "implement"
```

For a non-interactive, project-local Pi installation, run from the target project and add `--agent pi -y`, for example:

```bash
npx skills add Bruschkov/practical-agent-stuff --skill "refine" --agent pi -y
```

With `skills` 1.9.1, Pi installs are regular-file copies under `.agents/skills/<name>/`; no `--copy` flag is needed. Trust the reviewed project resources when Pi asks, then restart Pi or use `/reload`. Ignoring project resources prevents discovery of these skills (`--no-approve` does this in non-interactive runs). An installed skill can coexist with older user-global skills; a separate `--agent-dir` alone does not hide `~/.agents/skills/`. Global and symlink installation modes remain unverified; existing global copies are not updated by a project-local install.

For `project-init`, also install `agent-docs` using the command above. In the target project, invoke `/skill:project-init` (restart Pi or use `/reload` after installation). It inspects existing files, interviews in small rounds, and waits for confirmation before loading `agent-docs` and following its `init` workflow. Existing and greenfield projects are supported; no application scaffolding or installation is performed. Cancellation before confirmation leaves the project unchanged. If `agent-docs` is missing, it stops and explains the prerequisite. Afterward it may suggest `engineering-ready` as an optional next step; it never runs it.

For `engineering-ready`, install or update the skill, then restart Pi or use `/reload`:

- **Setup:** `/skill:engineering-ready` inspects the stack, interviews about missing decisions, and asks for plan approval before modifying files or installing tools. It preserves existing tools and defaults, adds only approved safeguards, and verifies passing checks and representative failures.
- **Full-project review:** `/skill:engineering-ready review` inspects existing engineering safeguards read-only and reports prioritized gaps, rough effort and verification limits. It does not install tools, fix findings, update docs/tracking or enter setup afterward.
- **Implementation wrap-up:** `/skill:engineering-ready review affected-area <accepted scope and changed paths>` bounds the review to the change and relevant integration. Include the accepted criteria and check results when available; missing scope prompts clarification. Unrelated gaps do not silently become remediation work.

Review runs only existing checks where authorized and safe; commands that write project files or need missing dependencies may remain unrun, or use approved isolated copies. Reported findings and prior implementation acceptance do not authorize fixes; remediation needs a separate approved plan. These invocation arguments are natural-language instructions, not a CLI parser.

Application scaffolding, deployment, commits/pushes and remote settings are not implicitly authorized. Installed `agent-docs` and `adr-skill` are optional setup integrations, not prerequisites. A [Python reference](skills/engineering-ready/references/python.md), [review workflow](skills/engineering-ready/references/review.md) and [verification scenarios](skills/engineering-ready/references/verification.md) accompany the skill. Adding source here does not update installed copies or activate GitHub settings; publish/push before installing these changes from the remote repository. Structural tests and scenario definitions are not proof of executed agent behavior.

For `refine`, invoke `/skill:refine` to discover the project's work source and prioritize configured incoming handoffs, or `/skill:refine <requirement, file or item>` to select input explicitly. It skips already-refined items unless you explicitly request a substantive change, and stops without edits if nothing is eligible. Once the scope and acceptance criteria are settled, it asks where to slot the work (Top, High or Low), then waits for approval of the concrete items, placement and tracking/archive writes before publishing. Without a documented order it asks which input to refine. It archives a handoff only after every intended item, dependency and origin mapping is verified; partial publication and failed archive moves resume without blindly creating the same work again. Missing/ambiguous tracking capabilities stop publication rather than creating a shadow backlog. It does not implement work, commit/push, change handoff configuration or require `implement`.

For `implement`, invoke `/skill:implement` for a shortlist of the top 2–3 safe, ready candidates (fewer if needed), or `/skill:implement <item or batch>` to select explicitly. You can also name an off-list item or batch in free text. It checks dependencies/overlap, waits for selection before claiming, verifies the advisory claim, inspects context, and waits for plan approval before implementation. Missing tracking access or safe work stops execution; it does not invent a backlog or silently take over another session. Claims reduce coordination risk, not races.

After implementing and running authorized checks, it waits for explicit user acceptance. Acceptance triggers the approved bounded wrap-up: reconcile durable context, run read-only affected-area engineering-readiness review, record non-blocking follow-ups, verify completion status and release this session's claim. Installed documentation/review skills are optional integrations; bounded direct fallbacks are included. Material new decisions, blocking findings or failed tracking writes pause completion; acceptance never authorizes unrelated remediation. Commit/push stays manual, no task branch/PR is required, and it stops after the batch.

Each workflow skill bundles its own shared reference; neither requires the other or a sibling installation. Separately installed versions do not synchronize automatically. See `refine`'s [intake instructions](skills/refine/references/handoff-intake.md) and [scenarios](skills/refine/references/verification.md), and `implement`'s [wrap-up procedure](skills/implement/references/wrap-up.md) and [scenarios](skills/implement/references/verification.md). Structural tests do not establish backend, installer, agent or concurrency behavior. [Executed evaluations](tests/skills/workflow.evaluations.md) cover bounded guided Markdown lifecycle/recovery, local Backlog.md CLI completion/dependencies, a shared-checkout pilot, and published remote installation with normal project-skill discovery. All six selective remote installs and the all-skills install were checked; normal `/skill:` usage was exercised for `refine`, `implement` and engineering-readiness review. These observations do not establish MCP support, race-free coordination, global/symlink installation or general compatibility. Publish/push future source changes before installing them remotely, then restart Pi or use `/reload`.

After repo path changes, reinstall affected skills if old lock entries point at removed paths.

## Pi extension installation

Check out the asset repository once:

```bash
git clone https://github.com/Bruschkov/practical-agent-stuff.git ~/src/practical-agent-stuff
cd ~/src/practical-agent-stuff
```

Install any extension globally:

### backlog-handoff

```bash
pi install ./pi-extensions/backlog-handoff/index.ts
```

### block-commands

```bash
pi install ./pi-extensions/block-commands.ts
```

For one project only, run `pi install -l` from that project with an absolute extension path.

To update installed extensions, run `git pull`, then restart Pi or use `/reload`.

### Retired devflow experiment

Devflow (formerly `backlog-workflow`) is no longer shipped or supported. Before updating an existing installation, stop active runs and remove its package/extension entry or symlink from your user/project Pi configuration. Keep project backlog data, drafts, handoffs, branches, and PRs. Restart Pi afterward. Use `refine` and `implement` for the replacement workflow; see [skill installation](#skill-installation).

Historical source and tests are available at commit `7592e4e2240a155e7601bec4e1faa3a528065796`.


## Lightweight context updates

`agent-docs` includes `/skill:agent-docs update-context` for session wrap-up: reconcile durable context, prune verified stale guidance, check affected links and report briefly. It does not start a full audit, bootstrap docs, update TODOs or require `refine`/`implement`. Natural language such as “update context from this session” works too.

The skill declares `user-invocable: true` for Crush command discovery; select `user:agent-docs` and pass `update-context`. Command syntax differs by agent. Publish source changes before updating GitHub-installed copies. For retired `update_context` prompt installations, follow the [migration and cleanup guidance](#legacy-prompt-migration) below.

## Legacy prompt migration

All seven legacy prompt templates are retired, with no compatibility wrappers:

| Retired prompt commands | Replacement |
|---|---|
| `/backlog-from-requirement`, `/backlog-from-handoff`, `/todo_create` | `/skill:refine <requirement or handoff file>` — approve work before publishing it to the project's existing work source. |
| `/backlog-start-task`, `/todo_next` | `/skill:implement <item or batch>` — select ready work, approve the plan, implement and accept results. Omit the argument for a shortlist with a free-text choice. |
| `/update_todo` | Work status is maintained as part of `refine` publication and `implement` progress/wrap-up; do not create a second tracking workflow. |
| `/update_context` | `/skill:agent-docs update-context` for standalone durable-context maintenance; `implement` already includes bounded context reconciliation after acceptance. |

Install or update the replacement skills using [skill installation](#skill-installation). `refine` preserves existing work rather than blindly replacing `TODO.md`; `implement` waits for plan approval and explicit result acceptance. Standalone `agent-docs` remains optional for implementation wrap-up because a bounded fallback is bundled.

### Clean up installed legacy prompts

Updating this checkout does **not** remove installed copies or symlinks. A symlink into the deleted `prompts/` directory becomes dangling; a copied template can keep exposing the obsolete command.

1. Inspect `~/.pi/agent/prompts/`, each affected project's `.pi/prompts/`, and any custom prompt locations. For the seven names in the table, remove only the corresponding `<name>.md` copies or symlinks after checking their identity and preserving any personal changes. Remove the symlink itself, not its target; keep unrelated templates, skills, extensions and project work data.
2. Check the `prompts` entries in user/project Pi settings (normally `~/.pi/agent/settings.json` and `.pi/settings.json`), custom agent-directory settings and any explicit launch/package prompt paths. Remove references that load only these retired templates or this repository's removed `prompts/` directory; preserve shared entries that also load unrelated templates.
3. Restart Pi or use `/reload`. Confirm the seven old prompt commands are absent from command completion and the installed replacement `/skill:` commands are available. If an old command remains, inspect its origin for another copy or custom path rather than deleting whole prompt directories.

This is cleanup guidance, not verification of global or symlink skill installation modes; those coverage limits remain unchanged.

## Usage model
Use this repo as curated storage for Pi-related tooling.

- reusable skill/extension worth versioning → put here
- personal scratch or temporary local prompt → keep out
- project-specific prompt → keep in that project
