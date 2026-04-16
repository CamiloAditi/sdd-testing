# ARCHITECTURE — High-Level Overview

> **For agents:** This file describes the general structure of the system.
> Read it completely before modifying any component.

---

## Overview

**SiteQ Pro** is a Clinical Trial Search Engine (CTSE) designed for pharmaceutical companies and CROs (Contract Research Organizations). It enables users to find clinical sites and researchers using natural language queries, which are semantically parsed into structured medical codes (e.g., SNOMED CT) before querying the backend.

The system emphasizes intuitive user experience, medical precision, and regulatory compliance (ICH E6 GCP, 21 CFR Part 11), while maintaining high accessibility standards (WCAG 2.2 Level AA).

## Main Components

The system is composed of two independently versioned and deployable repositories:

| Component | Responsibility | Location |
|-----------|----------------|----------|
| `siteq-pro-web` | Svelte 5 frontend web application. Implements the UI views (Login, Dashboard, Search Results) following a "High-End Editorial" design. | `/siteq-pro-web` |
| `siteq-pro-api` | Node.js + Express backend. Provides GraphQL and REST endpoints for clinical sites and researchers data. | `/siteq-pro-api` |

## Architectural Patterns

- **Main pattern:** Client-Server / Monolith-per-repo (Independent Repositories)
- **Frontend Pattern:** Component-based with Svelte 5 Runes for state management.
- **Backend Pattern:** Layered architecture (Express controllers -> Services -> Data).
- **API Contract:** Hybrid REST (v1) and GraphQL (for flexible queries).

## Critical External Dependencies

| Dependency | Purpose | Documentation |
|------------|---------|---------------|
| Svelte 5 | Frontend Framework | https://svelte.dev/docs/svelte/v5-migration-guide |
| Express.js | Backend Framework | https://expressjs.com/ |
| Apollo Server | GraphQL Implementation | https://www.apollographql.com/docs/apollo-server/ |
| SNOMED CT | Medical coding system for semantic parsing | https://www.snomed.org/ |

## Technical Constraints

- **Styling:** Inline styles ONLY in Svelte components. No external CSS frameworks.
- **Accessibility:** Must comply with WCAG 2.2 Level AA.
- **Regulatory:** Must support audit trails and compliance with 21 CFR Part 11.
- **Independence:** Each repository must be buildable and testable independently.
- **Coverage:** Minimum 80% test coverage for both repositories.
