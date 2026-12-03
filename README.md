# Agent Assets

Catch-all repo for versioned Pi assets.

Contains reusable but loosely related:
- skills
- extensions
- prompt templates

Not meant as one bulk-installable package. Pieces used selectively.

## Planning
- [TODO](TODO.md) — remaining workflow work; `refine`, `implement`, shared tracking instructions and engineering-readiness review mode are present in source. End-to-end verification and prompt migration remain pending.

## What lives here
- `skills/writing-agents-md/` — skill for writing/reviewing `AGENTS.md`
- `skills/agent-docs/` — skill for initializing/maintaining `.agents/docs/` and ADR placement
- [`skills/project-init/`](skills/project-init/SKILL.md) — inspect and clarify project intent before confirmed documentation initialization through installed `agent-docs`
- [`skills/engineering-ready/`](skills/engineering-ready/SKILL.md) — establish an approved engineering foundation or review existing safeguards read-only, across the full project or an implementation's affected area
- [`skills/refine/`](skills/refine/SKILL.md) — clarify handoffs/ideas into approved TODO items or tickets, preserving the project's existing tracker and handoff configuration
- [`skills/implement/`](skills/implement/SKILL.md) — implement a ready, coherent batch with claims, plan approval, user acceptance and automatic bounded wrap-up
- [`pi-extensions/backlog-handoff/`](pi-extensions/backlog-handoff/README.md) — cross-project backlog handoffs
- `pi-extensions/block-commands.ts` — block configured shell commands
- `prompts/` — prompt templates tracked in git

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

For `project-init`, also install `agent-docs` using the command above. In the target project, invoke `/skill:project-init` (restart Pi or use `/reload` after installation). It inspects existing files, interviews in small rounds, and waits for confirmation before loading `agent-docs` and following its `init` workflow. Existing and greenfield projects are supported; no application scaffolding or installation is performed. Cancellation before confirmation leaves the project unchanged. If `agent-docs` is missing, it stops and explains the prerequisite.

For `engineering-ready`, install or update the skill, then restart Pi or use `/reload`:

- **Setup:** `/skill:engineering-ready` inspects the stack, interviews about missing decisions, and asks for plan approval before modifying files or installing tools. It preserves existing tools and defaults, adds only approved safeguards, and verifies passing checks and representative failures.
- **Full-project review:** `/skill:engineering-ready review` inspects existing engineering safeguards read-only and reports prioritized gaps, rough effort and verification limits. It does not install tools, fix findings, update docs/tracking or enter setup afterward.
- **Implementation wrap-up:** `/skill:engineering-ready review affected-area <accepted scope and changed paths>` bounds the review to the change and relevant integration. Include the accepted criteria and check results when available; missing scope prompts clarification. Unrelated gaps do not silently become remediation work.

Review runs only existing checks where authorized and safe; commands that write project files or need missing dependencies may remain unrun, or use approved isolated copies. Reported findings and prior implementation acceptance do not authorize fixes; remediation needs a separate approved plan. These invocation arguments are natural-language instructions, not a CLI parser.

Application scaffolding, deployment, commits/pushes and remote settings are not implicitly authorized. Installed `agent-docs` and `adr-skill` are optional setup integrations, not prerequisites. A [Python reference](skills/engineering-ready/references/python.md), [review workflow](skills/engineering-ready/references/review.md) and [verification scenarios](skills/engineering-ready/references/verification.md) accompany the skill. Adding source here does not update installed copies or activate GitHub settings; publish/push before installing these changes from the remote repository. Structural tests and scenario definitions are not proof of executed agent behavior.

For `refine`, invoke `/skill:refine` to discover the project's work source and prioritize configured incoming handoffs, or `/skill:refine <requirement, file or item>` to select input explicitly. It inspects context, clarifies interactively, and waits for approval of the concrete items and tracking/archive writes before publishing. Without a documented order it asks which candidate to refine. It archives a handoff only after every intended item, dependency and origin mapping is verified; partial publication and failed archive moves resume without blindly creating the same work again. Missing/ambiguous tracking capabilities stop publication rather than creating a shadow backlog. It does not implement work, commit/push, change handoff configuration or require `implement`.

For `implement`, invoke `/skill:implement` to select the next coherent, ready, unblocked batch, or `/skill:implement <item or batch>` to select explicitly. It checks dependencies/overlap, records and verifies an advisory claim using agreed conventions, inspects context, and waits for plan approval before implementation. Missing tracking access or safe work stops execution; it does not invent a backlog or silently take over another session. Claims reduce coordination risk, not races.

After implementing and running authorized checks, it waits for explicit user acceptance. Acceptance triggers the approved bounded wrap-up: reconcile durable context, run read-only affected-area engineering-readiness review, record non-blocking follow-ups, verify completion status and release this session's claim. Installed documentation/review skills are optional integrations; bounded direct fallbacks are included. Material new decisions, blocking findings or failed tracking writes pause completion; acceptance never authorizes unrelated remediation. Commit/push stays manual, no task branch/PR is required, and it stops after the batch.

Each workflow skill bundles its own shared reference; neither requires the other or a sibling installation. Separately installed versions do not synchronize automatically. See `refine`'s [intake instructions](skills/refine/references/handoff-intake.md) and [scenarios](skills/refine/references/verification.md), and `implement`'s [wrap-up procedure](skills/implement/references/wrap-up.md) and [scenarios](skills/implement/references/verification.md). Structural tests do not establish backend, installer, agent or concurrency behavior. [Executed smoke evaluations](tests/skills/workflow.evaluations.md) cover guided Markdown flows, selective local copy installation with explicit-path invocation, and basic local Backlog.md CLI publication/claim/pause; broader failure, concurrency and remote-install verification remain pending. Publish/push before installing the new skills from the remote repository, then restart Pi or use `/reload`.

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

Devflow (formerly `backlog-workflow`) is no longer shipped or supported. Before updating an existing installation, stop active runs and remove its package/extension entry or symlink from your user/project Pi configuration. Keep project backlog data, drafts, handoffs, branches, and PRs. Restart Pi afterward. The replacement workflow is not yet complete; see [TODO](TODO.md).

Historical source and tests are available at commit `7592e4e2240a155e7601bec4e1faa3a528065796`.


## Prompt workflow
Prompt templates in `prompts/` are source of truth.

They can be symlinked into `~/.pi/agent/prompts/` so Pi loads them from normal global location while files stay version-controlled here.

Current tracked prompts:
- `backlog-from-handoff.md`
- `backlog-from-requirement.md`
- `backlog-start-task.md`

## Usage model
Use this repo as curated storage for Pi-related tooling.

- reusable prompt/skill/extension worth versioning → put here
- personal scratch or temporary local prompt → keep out
- project-specific prompt → keep in that project
