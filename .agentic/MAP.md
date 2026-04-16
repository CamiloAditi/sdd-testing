# MAP — Project File Map

> **For agents:** Use this file to locate any file quickly
> without needing to explore the full directory tree.

---

## General Structure

```
/
├── .agentic/                  ← Agentic project context
│   ├── ARCHITECTURE.md        ← High-level structure
│   ├── BOOTSTRAP.md           ← Mandatory onboarding protocol
│   ├── DESIGN.md              ← UI/UX guidelines
│   ├── GLOSARY.md             ← Domain glossary
│   ├── MAP.md                 ← This file
│   ├── MEMORY.md              ← Technical decisions log
│   ├── TEST-PLAN.md           ← Testing standards
│   └── specs/                 ← Feature specifications
├── docs/                      ← Project documentation
│   └── requiments.md          ← Master requirements (source of truth)
├── mock/                      ← Visual and functional mocks
│   └── placeholder/           ← UI/UX reference assets (Login, Dashboard, Results, Design)
├── siteq-pro-api/             ← Node.js/Express Backend
│   ├── src/                   ← Source code (Express controllers, Services, Data)
│   │   ├── app.js             ← Express app definition
│   │   ├── index.js           ← Entry point
│   │   ├── data/              ← Mock data and generators
│   │   ├── graphql/           ← Schema and resolvers
│   │   └── services/          ← Business logic (e.g., SNOMED CT parser placeholder)
│   └── test/                  ← Backend test suite (Vitest)
└── siteq-pro-web/             ← Svelte 5 Frontend
    ├── src/                   ← Frontend source code
    │   ├── lib/               ← Reusable components and logic (runes, types)
    │   └── routes/            ← SvelteKit routes (+page.svelte files)
    ├── static/                ← Static assets (favicon, robots.txt)
    └── svelte.config.js       ← Svelte/Vite configuration
```

## Critical Files

| File | Purpose |
|------|---------|
| `docs/requiments.md` | Master requirements specification (v0.1.0). |
| `siteq-pro-web/src/routes/+page.svelte` | Login page (Home). |
| `siteq-pro-web/src/routes/dashboard/+page.svelte` | Dashboard / Search page. |
| `siteq-pro-web/src/routes/search-result/+page.svelte` | Search results page. |
| `siteq-pro-api/src/app.js` | API server and REST endpoints. |
| `siteq-pro-api/src/graphql/schema.js` | GraphQL schema definition. |
| `mock/placeholder/DESIGN.md` | Core design system and visual instructions. |

## Main Modules / Directories

| Directory | Contents |
|-----------|----------|
| `siteq-pro-web/src/lib` | Svelte 5 runes, types, and core UI logic. |
| `siteq-pro-api/src/services` | SNOMED CT parsing and other domain services. |
| `.agentic/specs/` | Specific module/feature requirement documents. |

## Configuration

| File | Purpose |
|------|---------|
| `siteq-pro-api/.env` | Backend environment variables (PORT, CORS ORIGIN). |
| `siteq-pro-web/svelte.config.js` | Svelte compiler and kit settings. |

## Tests

- **Backend Location:** `siteq-pro-api/test/`
- **Frontend Location:** `siteq-pro-web/src/**/*.test.ts` (vitest)
- **Commands:** `npm run test` (in respective repo), `npm run test:coverage` for detailed metrics.
