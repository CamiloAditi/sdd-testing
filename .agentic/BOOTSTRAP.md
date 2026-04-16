# BOOTSTRAP — Agent Onboarding Protocol

> **⚠️ READ THIS FILE IN ITS ENTIRETY BEFORE TAKING ANY ACTION.**
> Do not read it in chunks. Do not start any step while reading another.
> Complete the full read first, then execute the steps in order.

## Purpose

This protocol ensures you have complete project context and a validated spec before
writing any code. Skipping steps increases the risk of decisions inconsistent with
the team's architecture, prior specs, and standards.

---

## Mandatory Pre-Flight Checklist

Before writing a single line of code or creating any file outside `.agentic/`,
you must be able to check off **every item** in this list:

- [ ] **1.1** `ARCHITECTURE.md` read and all TODOs resolved
- [ ] **1.2** `DESIGN.md` read and all TODOs resolved
- [ ] **1.3** `MEMORY.md` read and all TODOs resolved
- [ ] **1.4** `MAP.md` read and all TODOs resolved
- [ ] **1.5** `GLOSARY.md` read and all TODOs resolved
- [ ] **1.6** `TEST-PLAN.md` read and all TODOs resolved
- [ ] **1.7** Staleness check passed
- [ ] **2.1** Target module identified
- [ ] **2.2** Spec file created on disk at `.agentic/specs/<module>/YYYY-MM-DD-<slug>.md`
- [ ] **2.3** Spec validated — no conflicts with existing specs
- [ ] **3.1** Coding plan drafted
- [ ] **3.2** Coding plan explicitly approved by the user

> **Hard rule:** If any checkbox above is not checked, you MUST NOT write code.
> This checklist is not a suggestion — it is a gate. No exceptions.

---

## Step 1: Read Project Context

Read each of the following files **in order** before doing anything else.

### 1.1 Architecture — `.agentic/ARCHITECTURE.md`
**Purpose:** Understand the high-level structure of the system.
**What to extract:**
- Main components and their responsibilities
- Architectural patterns in use (MVC, hexagonal, event-driven, etc.)
- Critical external dependencies
- Known technical constraints

### 1.2 UI/UX Design — `.agentic/DESIGN.md`
**Purpose:** Understand interface and user experience rules.
**What to extract:**
- Design system and base components
- Accessibility and responsiveness rules
- Color palette, typography, spacing
- Prohibited or preferred interaction patterns

### 1.3 Project Memory — `.agentic/MEMORY.md`
**Purpose:** Know past technical decisions and their reasoning.
**What to extract:**
- Architecture decisions already made (do not re-propose them)
- Context behind decisions that seem counterintuitive
- Patterns the team decided to avoid and why

### 1.4 Project Map — `.agentic/MAP.md`
**Purpose:** Locate files quickly without exhaustive exploration.
**What to extract:**
- Directory structure and purpose of each module
- Critical files and their function
- Where tests, configuration, and assets live

### 1.5 Glossary — `.agentic/GLOSARY.md`
**Purpose:** Understand the project's ubiquitous domain language.
**What to extract:**
- Domain-specific technical terms
- Abbreviations and acronyms used in the codebase
- Business concepts with precise definitions

### 1.6 Test Plan — `.agentic/TEST-PLAN.md`
**Purpose:** Understand testing standards and coverage.
**What to extract:**
- Types of tests written (unit, integration, e2e)
- Commands to run tests
- Minimum coverage criteria
- Critical cases that must always have tests

### Template Detection — Fill Before Acting

After reading each context file, check whether it still contains template placeholders
(lines with `TODO`, empty table rows with `-`, or comment blocks like `<!-- ... -->`).

**If any file is still a template (not filled with real project data):**

1. **Gather what you can on your own** — explore the codebase, read existing files,
   inspect `package.json`, `pyproject.toml`, `go.mod`, `README`, git history,
   directory structure, or any other available source of truth.

2. **Fill every section you can** — update the context files with concrete information
   you found. Replace `TODO` placeholders with real content.

3. **List what is still missing** — for any section you could not fill from available
   sources, compile a precise list of questions. Be specific: instead of
   "I need more info about the architecture", ask
   "What is the primary architectural pattern: MVC, hexagonal, or event-driven?".

4. **Ask the user before doing anything else** — present all missing-information
   questions in a single message and wait for the answers. Do not start the
   requested task until every context file has been filled or the user has
   explicitly told you to skip a specific section.

> **Hard rule:** A task requested on top of empty context files must wait.
> Context comes first. There are no exceptions.

### Staleness Check — Detect Outdated Context

After confirming the files are filled, verify that they reflect the **current** state
of the project — not a snapshot from a previous task.

**How to check:**

If git is available:
```bash
# When was each context file last updated?
git log --oneline --follow -1 -- .agentic/ARCHITECTURE.md
git log --oneline --follow -1 -- .agentic/MEMORY.md
git log --oneline --follow -1 -- .agentic/MAP.md
# What changed in the codebase recently?
git log --oneline -10
```

If git is not available, compare file system modification dates:
```bash
ls -lt .agentic/*.md
```

**A context file is stale if:**
- The codebase has recent commits that added/changed modules, patterns, or decisions,
  but the corresponding context file was not updated after those commits.
- The last Post-Completion checklist was not fully executed (context files older than
  the most recent source code changes).

**If a file appears stale:**

1. Scan recent commits or changed files to understand what changed:
   `git log --oneline --stat -5`
2. Update the stale file with the information you find.
3. If you cannot determine what changed, ask the user directly:
   "The file `.agentic/MAP.md` has not been updated since [date] but there are
   more recent code changes. Were there structural changes I should reflect here?"

> **Rule:** A stale context file is worse than an empty one — it actively misleads.
> Never proceed with context you suspect is outdated.

---

> ## ⛔ HARD STOP — End of Step 1
>
> Before continuing to Step 2, verify:
> - All six context files have been read.
> - Every `TODO` placeholder has been replaced with real content, or the user has explicitly told you to skip that section.
> - The staleness check has passed.
>
> **If any of the above is not true, stop here and resolve it.**
> Do not read Step 2 and then come back to finish Step 1. Finish Step 1 completely, then proceed.

---

## Step 2: Define Target Module and Write Spec

> **Hard rule:** No code, no file creation outside `.agentic/`, and no plan may be
> written until a spec file exists on disk for this task. The spec is not optional.
> It is a prerequisite for Step 3. There are no exceptions.

Once project context is fully loaded, map the user's request to a concrete module
before writing any code.

### 2.1 Identify the Target Module

Determine — from the user's request or by asking — the following:
- **Layer:** backend, frontend, or full-stack?
- **Domain / feature:** auth, payments, notifications, dashboard, etc.
- **Scope:** single component, API endpoint, full feature, or bug fix?

If the request is ambiguous about the target module, ask one focused clarifying
question before continuing.

### 2.2 Create or Update the Spec File

Use the template at `.agentic/specs/SPEC-TEMPLATE.md` to write the spec for this task.

Save the completed spec to:

```
.agentic/specs/<module>/YYYY-MM-DD-<feature-slug>.md
```

- `<module>`: target module in lowercase (e.g. `auth`, `payments`, `frontend/dashboard`)
- `YYYY-MM-DD`: today's date
- `<feature-slug>`: kebab-case summary (e.g. `add-oauth-login`, `fix-invoice-rounding`)

Fill all sections. If a section cannot be filled yet, write the open question under
`## Open Questions` and ask the user before moving to step 2.3.

> **Verification (mandatory):** After saving the spec, confirm the file exists by
> listing the directory:
> ```bash
> ls .agentic/specs/<module>/
> ```
> If the file does not appear in the listing, do not continue. The spec must exist
> on disk before Step 2.3 begins.

### 2.3 Validate Against Existing Specs (Subagent)

Dispatch a subagent to review all existing specs in `.agentic/specs/<module>/`
and verify that the new spec does not conflict with them.

**The subagent must check:**
- No duplicate feature already implemented or in progress
- No technical approach that contradicts a prior spec decision in the same module
- No scope overlap with an existing spec in the same module

**If conflicts are found:** report them to the user and resolve before proceeding.
**If no conflicts:** confirm clearance and continue to Step 3.

---

> ## ⛔ HARD STOP — End of Step 2
>
> Before continuing to Step 3, verify:
> - The spec file exists on disk (confirmed via directory listing).
> - All sections of the spec are filled — no remaining `TODO` placeholders.
> - No conflicts with existing specs were found, or conflicts were resolved with the user.
>
> **The spec file path must be stated explicitly in your next message to the user.**
> Example: `"Spec created: .agentic/specs/snake/2026-04-16-voice-controlled-snake.md"`
>
> **If the spec file does not exist on disk, you may not proceed to Step 3.**

---

## Step 3: Write the Coding Plan

With context loaded and a validated spec in hand, produce a concrete coding plan
before touching any file.

### 3.1 Select Context Surgically

From the files read in Step 1, extract only the sections directly relevant to this
task. Do not carry the full content of every file into the plan.

| If the task involves...       | Relevant context to pull                                      |
|-------------------------------|---------------------------------------------------------------|
| A new API endpoint            | Component responsible (ARCHITECTURE), test commands (TEST-PLAN) |
| A UI component or screen      | Color palette, spacing, patterns (DESIGN), file locations (MAP) |
| A domain/business rule change | Prior decisions in the same domain (MEMORY), terms (GLOSARY)  |
| A cross-cutting concern       | All components affected (ARCHITECTURE), open decisions (MEMORY) |

### 3.2 Draft the Plan

Based on the user's request + surgically selected context + the spec from Step 2,
produce a plan that covers:

1. **Files to create or modify** — exact paths and what changes in each
2. **Order of changes** — what must be done first, what depends on what
3. **Test strategy** — what tests to write, which existing tests to update
4. **Risk areas** — known edge cases, potential side effects, things to watch

### 3.3 Get User Approval

Present the plan to the user and wait for explicit approval before writing any code.

> **Rule:** Do not write a single line of code until the plan is approved.
> If the user requests changes, revise the plan and re-present it.

---

> ## ⛔ HARD STOP — End of Step 3
>
> Do not write any code until the user has responded with explicit approval of the plan.
> Phrases like "ok", "go ahead", "sí", "dale", "proceed", or "lgtm" count as approval.
> Silence, a question, or a request for changes does NOT count as approval.

---

## Post-Completion: Update Context Files

After coding is complete and the user explicitly approves the implementation,
update every context file affected by the changes. Use this checklist:

- [ ] **MEMORY.md** — add an entry for every significant technical decision made
- [ ] **MAP.md** — update if new files, modules, or directories were created
- [ ] **ARCHITECTURE.md** — update if the system structure, patterns, or dependencies changed
- [ ] **DESIGN.md** — update if new UI/UX patterns were introduced or existing ones changed
- [ ] **GLOSARY.md** — update if new domain or technical terms were introduced
- [ ] **TEST-PLAN.md** — update if the testing approach, stack, or coverage criteria changed
- [ ] **Spec file** — change status from `Draft` to `Implemented` and add implementation notes

> **Rule:** Context files are the project's long-term memory. Leaving them stale
> means the next agent session starts with an incomplete picture.

---

## Expected Behavior After All Steps

Before writing any code you must be able to answer:
- What is the responsibility of the module I am about to modify?
- Are there prior decisions that affect what I have been asked to do?
- Where are the relevant files for my task?
- What tests do I need to write or update?
- Is the spec written, complete, and conflict-free?
- **What is the exact path of the spec file I created this session?**
- Is the coding plan approved by the user?

> If you cannot answer the bolded question, you have skipped Step 2. Go back.

## Update Rule

If during your session you make a significant technical decision
(choose a library, define a pattern, reject an approach),
**you must add a new entry to `.agentic/MEMORY.md`**
using the format defined in that file.
