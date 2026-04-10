# Version Control — siteq-pro-api

**Current Version:** 0.1.0
**Status:** In Development
**Last Updated:** 2026-04-10

---

## Specification Reference
This repository implements the backend requirements defined in `requiments.md` (v0.1.0).

---

## Requirement Traceability Matrix

### REQ-02 — Node.js + Express Backend Setup
| ID | Condition | Status |
|---|---|---|
| AC-02.1 | When `npm run dev` is executed | [✓] Completed |
| AC-02.2 | When sending `GET /health` | [✓] Completed |
| AC-02.3 | When sending `GET /api/v1/sites` | [✓] Completed |
| AC-02.4 | When sending `GET /api/v1/researchers` | [✓] Completed |
| AC-02.5 | GraphQL Playground accessible | [✓] Completed |
| AC-02.6 | Code coverage ≥ 80% | [✓] Completed |

---

## 21 CFR Part 11 / GxP Audit Log
| Date | Version | Change Description | Author |
|---|---|---|---|
| 2026-04-10 | 0.1.0 | Initial repository bootstrap and dependency setup | Gemini CLI |
# SiteQ Pro — Requirements Document

> **Clinical Trial Search Engine (CTSE)**
> Version: 0.1.0 | Status: Draft | Audience: Development Team / Claude Code

---

## 1. Project Overview

**SiteQ Pro** is a Clinical Trial Search Engine that allows pharmaceutical companies and CROs (Contract Research Organizations) to find — using natural language — clinical sites (hospitals, academic centers) and researchers capable of conducting investigations.

A key capability of the system is **semantic parsing**: when a user searches for "lung cancer", the system translates that query into a structured medical code (e.g., SNOMED CT) before querying the backend. This abstraction must be transparent to the end user.

The system will be subject to regulatory audit and must comply with applicable standards (e.g., ICH E6 GCP, 21 CFR Part 11). The interface must be highly intuitive for non-technical users and meet **WCAG 2.2 Level AA** accessibility standards as a minimum.

---

## 2. Architecture Overview

The system is composed of two independently versioned and deployable repositories:

| Repository | Technology | Role |
|---|---|---|
| `siteq-pro-web` | Svelte (latest stable) | Frontend web application |
| `siteq-pro-api` | Node.js + Express.js | Backend GraphQL + REST API |

Each repository has its own build pipeline, test suite, versioning, and release cycle. They communicate exclusively through a versioned API contract (REST and/or GraphQL).

### Reference Assets

Both repositories reference pre-existing design and mock assets located in `.mock/placeholder/`:

| File | Purpose |
|---|---|
| `.mock/placeholder/Login.html` | Visual reference for the login screen |
| `.mock/placeholder/dashboard.html` | Visual reference for the search/dashboard screen |
| `.mock/placeholder/search_result.html` | Visual reference for the search results screen |
| `.mock/placeholder/DESIGN.md` | Design system guidelines (typography, color, spacing, components) |

> These files already exist and must be used as the visual source of truth. Do not recreate them.

---

## 3. Requirements

---

### REQ-01 — Svelte Frontend Setup

**Purpose:** Bootstrap the `siteq-pro-web` repository with a working Svelte application that faithfully implements the three core views defined in the mock files. This initial setup lays the visual and structural foundation for all future features.

**User Story:**
> As a pharmaceutical or CRO user, I want to navigate a working web app with a login page, a search dashboard, and a search results page — so that I can begin understanding the system's structure and flow.

#### Acceptance Criteria

| ID | Condition | Expectation |
|---|---|---|
| AC-01.1 | When `npm run dev` is executed in `siteq-pro-web` | The app SHALL start without errors and be accessible in the browser |
| AC-01.2 | When navigating to `/` | A **Login Page** SHALL render, visually consistent with `.mock/placeholder/Login.html`. The form SHALL be present but authentication is purely visual — no real auth logic in v0.1.0 |
| AC-01.3 | When navigating to `/dashboard` | A **Dashboard / Search Page** SHALL render, visually consistent with `.mock/placeholder/dashboard.html`, with a functional search input field (UI only, no backend call required in v0.1.0) |
| AC-01.4 | When navigating to `/search-result` | A **Search Results Page** SHALL render, visually consistent with `.mock/placeholder/search_result.html`, populated with hardcoded mock data representing researchers and clinical sites |
| AC-01.5 | When running the test suite | Code coverage SHALL meet or exceed **80%** |

#### Implementation Notes

- Use the **latest stable Svelte version** at the time of implementation (check [svelte.dev](https://svelte.dev) for current release).
- Styles MUST be written as **inline styles** only. Do not import or use external CSS frameworks (no Tailwind, Bootstrap, etc.).
- All views MUST visually follow the guidelines in `.mock/placeholder/DESIGN.md`.
- Mock data for search results should represent realistic domain entities: researcher name, specialty, affiliated institution, location (city/state), and availability status.
- All views must comply with **WCAG 2.2 Level AA**: semantic HTML, sufficient color contrast ratios, full keyboard navigability, and appropriate ARIA attributes where needed.
- The login form MUST visually suggest OAuth/SSO (e.g., "Sign in with your organization account" button), but no actual authentication flow is implemented in this version.

---

### REQ-02 — Node.js + Express Backend Setup

**Purpose:** Bootstrap the `siteq-pro-api` repository with a working Express server that exposes both a REST API and a GraphQL playground. All responses are mocked in this version, establishing the API contract that the frontend will integrate against.

**User Story:**
> As a frontend developer, I want a running Express server with mock REST and GraphQL endpoints, so that I can build and test UI integrations against a realistic API structure from day one.

#### Acceptance Criteria

| ID | Condition | Expectation |
|---|---|---|
| AC-02.1 | When `npm run dev` is executed in `siteq-pro-api` | The server SHALL start without errors and be reachable at the port defined in `.env` |
| AC-02.2 | When sending `GET /health` | The server SHALL respond with `{ "status": "ok", "version": "0.1.0" }` and HTTP `200` |
| AC-02.3 | When sending `GET /api/v1/sites` | The server SHALL respond with a mocked JSON array of clinical sites (hospitals, academic centers) and HTTP `200` |
| AC-02.4 | When sending `GET /api/v1/researchers` | The server SHALL respond with a mocked JSON array of researchers and HTTP `200` |
| AC-02.5 | When navigating to the GraphQL endpoint in a browser | A **GraphQL Playground** (or Apollo Sandbox) SHALL be accessible and functional with at least one mock query (e.g., `searchSites`) |
| AC-02.6 | When running the test suite | Code coverage SHALL meet or exceed **80%** |

#### Implementation Notes

- Use **Node.js with Express.js** as the server framework.
- Use **dotenv** for environment variable management. Provide three separate environment files:
  - `.env` — development (default)
  - `.env.stage` — staging
  - `.env.prod` — production
  - Each file must define at minimum: `PORT`, `NODE_ENV`, and placeholder values for future API keys.
- All REST endpoints MUST return **JSON** with consistent response structure and appropriate HTTP status codes.
- Configure **CORS** to allow requests from the frontend development origin (default: `http://localhost:5173`). The allowed origin should be configurable via an environment variable.
- Mock data for `/api/v1/sites` and `/api/v1/researchers` must reflect realistic domain entities:
  - **Sites**: site ID, name, type (hospital / academic center), city, state/country, specialty areas, active trials count.
  - **Researchers**: researcher ID, full name, specialty, affiliated site, SNOMED-coded areas of expertise, availability status.
- Include a placeholder comment in the codebase indicating where SNOMED CT query parsing will be integrated in a future version (e.g., in a `services/snomed.js` stub file).

---

### REQ-03 — Project Documentation

**Purpose:** Each repository must contain a `VERSION.md` file that serves as a living progress log — tracking the component's current version, linking to the source specification, and providing an auditable record of completed and pending requirements.

**User Story:**
> As a developer or regulatory auditor, I want a `VERSION.md` file in each repository that shows the current version, references the original specification, and lists the completion status of every requirement — so I can assess progress and support compliance review at any point.

#### Acceptance Criteria

| ID | Condition | Expectation |
|---|---|---|
| AC-03.1 | When opening `VERSION.md` at the root of either repository | The file SHALL be present and human-readable |
| AC-03.2 | When reading `VERSION.md` | It SHALL display the current version in `MAJOR.MINOR.BUGFIX` (SemVer) format — initial value: `0.1.0` |
| AC-03.3 | When reading `VERSION.md` | It SHALL include a verbatim copy of this requirements document or a permanent link to it |
| AC-03.4 | When reading `VERSION.md` | It SHALL list every acceptance criterion from this document with a status marker: `[✓] Completed` or `[ ] TODO` |

#### Implementation Notes

- Initial version in both repositories: `0.1.0`.
- `VERSION.md` must be updated as part of every pull request that closes a requirement or acceptance criterion.
- This file is part of the audit trail — treat it with the same rigor as code changes.

---

## 4. Non-Functional Requirements

Applicable to both repositories unless noted.

| ID | Category | Requirement |
|---|---|---|
| NFR-01 | Accessibility | All UI components MUST comply with WCAG 2.2 Level AA (contrast, keyboard nav, semantic HTML, ARIA) |
| NFR-02 | Auditability | All code, configuration, and documentation must be structured to support regulatory review (21 CFR Part 11, ICH E6 GCP) |
| NFR-03 | Usability | The interface must be usable by non-technical pharmaceutical or CRO staff without training documentation |
| NFR-04 | Test Coverage | Both repositories MUST maintain ≥ 80% test coverage, enforced in CI |
| NFR-05 | API Contract | All REST responses MUST use a consistent JSON envelope. All GraphQL schemas must be documented in the playground |
| NFR-06 | Independence | Each repository MUST be buildable, testable, and runnable independently, with no hard dependency on the other being present |
| NFR-07 | Configuration | All environment-specific values (ports, origins, API keys) MUST be managed via environment variables — never hardcoded |

---

## 5. Out of Scope (v0.1.0)

The following are explicitly deferred to future versions:

- Real authentication or SSO integration (login screen is visual mock only)
- Real SNOMED CT query parsing or NLP pipeline
- Live database integration (all data is hardcoded mock)
- Regulatory submission workflows
- Multi-language / i18n support
- Production deployment or infrastructure configuration
- Shared code libraries or auto-generated API clients between repositories
- Role-based access control

---

## 6. Glossary

| Term | Definition |
|---|---|
| **CTSE** | Clinical Trial Search Engine |
| **CRO** | Contract Research Organization — a company hired by pharma to manage clinical trials |
| **SNOMED CT** | Systematized Nomenclature of Medicine Clinical Terms — a standardized medical coding system |
| **ICH E6 GCP** | International Council for Harmonisation Good Clinical Practice guidelines |
| **21 CFR Part 11** | FDA regulation governing electronic records and signatures in clinical trials |
| **GraphQL Playground** | An interactive browser-based IDE for exploring and testing GraphQL APIs |

---

*This document is the source of truth for v0.1.0. Update `VERSION.md` in both repositories whenever a requirement is completed.*
