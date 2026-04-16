# MEMORY — Technical Decisions Log

> **For agents:** This file records technical decisions made during development.
> Read ALL entries before proposing solutions.
> Add a new entry every time you make a significant technical decision.

## Entry Format

```
## [YYYY-MM-DD] Author: Name/Agent
**Decision:** What was decided (or decided against)
**Context:** Why this decision was raised
**Reasoning:** Why this specific decision was made
**Consequences:** What this decision implies going forward
```

---

## [2026-04-16] Author: Setup Script
**Decision:** Initialize agentic context structure under `.agentic/`
**Context:** New project requires an onboarding protocol for AI agents
**Reasoning:** Centralizing project context allows any agent (Claude, Cursor, Gemini, etc.) to operate consistently without exhaustive codebase exploration
**Consequences:** Every agent must read `.agentic/BOOTSTRAP.md` before acting; technical decisions must be documented in this file
