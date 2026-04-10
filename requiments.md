# SiteQ — Requirements Document

> **Clinical Trial Management System**
> Version: 0.1.0 | Status: Draft | Audience: Development Team

---

## 1. Project Overview

**SiteQ Pro** is a Clinical Trial Search Engine (CTSE) designed to search in natural languaje sites (Hospitals and academic centers) or Researchers who can develop investigations — from protocol setup through participant tracking, data collection, and regulatory reporting.

The system will be subject to regulatory audit and must comply with applicable standards (e.g., ICH E6 GCP, 21 CFR Part 11). Because its end users are non-technical clinical staff  i.e the users (pharmaceutical or CRO (Contract Research Organization) ) search lung cancer and the system parse this in SNOMED code, the interface must be highly intuitive and meet **WCAG 2.2 Level AA** accessibility standards as a minimum baseline.

---

## 2. Architecture Overview

The system is composed of two independently versioned and deployable repositories:

| Repository | Technology | Role |
|---|---|---|
| `siteq-pro-web` | Svelte (latest) | Frontend web application |
| `siteq-pro-api` | Go | Backend REST API |

Each repository has its own build pipeline, test suite, versioning, and release cycle. They communicate exclusively through a versioned REST API contract.

---

## 3. Requirements

---

### REQ-01 — Svelte Frontend Setup

**Purpose:** Bootstrap the web application that clinical staff will use. It must render without errors and include representative views that will be evolved into real screens as the product matures.

**User Story:**
> As a pharmaceutical or CRO, I want to access a web app with a login page, a dashboard (Search page) and search result, so that I can understand the structure of the system and begin navigating it.

#### Acceptance Criteria

| ID | Condition | Expectation |
|---|---|---|
| AC-01.1 | When the Svelte app is started | It SHALL run without errors in the browser console or terminal |
| AC-01.2 | When navigating to the root route (`/`) | A **Login Page** SHALL render with `.mock/placeholder/Login.html` this page AND use OAUTH or Single Sign on (SSO) |
| AC-01.3 | When navigating to the dashboard route (`/dashboard`) | A **Dashboard View** SHALL render with `.mock/placeholder/dashboard.html` data |
| AC-01.4 | When navigating to the dashboard route (`/search-result`) | A **Search results View** SHALL render with `.mock/placeholder/search_result.html`data |
| AC-01.5 | When reviewing test coverage reports | Code coverage SHALL meet or exceed **80%** |

#### Notes
- Use the **latest stable Svelte version** at time of implementation.
- Styles MUST be written as **inline styles** (no external CSS frameworks or stylesheet imports).
- Mock data should reflect realistic clinical trial entities (e.g., Researchers, Hospitals, Academic centers).
- All rendered views must meet **WCAG 2.2 Level AA** (sufficient color contrast, keyboard navigability, semantic HTML).
- All rendered views must follow the `.mock/placeholder/DESIGN.md`

---

### REQ-02 — Node Backend Setup

**Purpose:** Establish the Graph Ql server that the frontend will communicate with. It should expose a mocked Grahp Ql and REST API that can be progressively replaced with real business logic and database integration in future iterations.

**User Story:**
> As a developer, I want a running Node.js using express.js as framework, API server that exposes mock REST endpoints and Graph ql playground, so that the frontend team can integrate against a realistic API contract from day one.

#### Acceptance Criteria

| ID | Condition | Expectation |
|---|---|---|
| AC-02.1 | When the express app is started | It SHALL run without errors and be reachable at its configured port |
| AC-02.2 | When sending a `GET` request to `/api/v1/trials` | It SHALL respond with a mocked JSON list of clinical trials and HTTP status `200` |
| AC-02.3 | When sending a `GET` request to `/health` | It SHALL respond with a health check JSON payload and HTTP status `200` |
| AC-02.5 | When reviewing test coverage reports | Code coverage SHALL meet or exceed **80%** |

#### Notes
- Use **Node** as the primary language..
- All endpoints MUST return **JSON** responses with appropriate HTTP status codes.
- Mock responses should reflect clinical trial search (e.g., Researchers, Hospitals, Academic centers, States).
- CORS must be configured to allow requests from the frontend development origin.
- Must use DotEnv and set environment variables here as PORT, API keys, etc. separate all enviroments to improve the configurability (i.e., .env (Development), .env.prod (Production), .env.stage)

---

### REQ-03 — Project Documentation

**Purpose:** Maintain a living document in each repository that tracks the current version of that component, links back to the original specification, and provides a clear task-by-task progress log for developers and auditors.

**User Story:**
> As a team member or auditor, I want a versioned changelog file in each repository that records the component version, its source specification, and the completion status of each requirement, so that I can track progress and support regulatory review.

#### Acceptance Criteria

| ID | Condition | Expectation |
|---|---|---|
| AC-03.1 | When opening the `VERSION.md` file at the root of either repository | It SHALL be present and human-readable |
| AC-03.2 | When reading `VERSION.md` | It SHALL display the current version number following `MAJOR.MINOR.BUGFIX` (SemVer) format |
| AC-03.3 | When reading `VERSION.md` | It SHALL include a reference or copy of the original requirements specification |
| AC-03.4 | When reading `VERSION.md` | It SHALL list each relevant requirement and mark each as either `[✓] Completed` or `[ ] TODO` |

#### Notes
- The initial version in both repositories MUST be `0.1.0`, reflecting pre-release status.
- `VERSION.md` should be updated as part of each pull request or sprint that completes a requirement.
- This file serves a dual purpose: developer transparency and audit trail support.

---

## 4. Non-Functional Requirements

These apply globally across both repositories.

| ID | Category | Requirement |
|---|---|---|
| NFR-01 | Accessibility | All UI components MUST comply with WCAG 2.2 Level AA at minimum |
| NFR-02 | Auditability | Code, configuration, and documentation must be structured to support regulatory review (e.g., 21 CFR Part 11, ICH E6 GCP) |
| NFR-03 | Usability | The interface must be navigable by non-technical clinical staff without requiring training materials |
| NFR-04 | Test Coverage | Both repositories MUST maintain ≥ 80% test coverage, enforced in CI |
| NFR-05 | API Contract | All API responses MUST use JSON with a consistent structure and explicit HTTP status codes |
| NFR-06 | Repository Independence | Each repository MUST be buildable, testable, and deployable independently of the other |

---

## 5. Out of Scope (v0.1.0)

The following are explicitly excluded from this initial version:

- Authentication and role-based access control
- Real database integration (all data is mocked)
- Regulatory submission workflows
- Multi-language / i18n support
- Production deployment configuration
- Shared code libraries or API client generation between repositories

---

*This document should be reviewed and updated at the start of each development sprint.*
