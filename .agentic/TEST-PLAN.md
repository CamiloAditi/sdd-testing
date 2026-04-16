# TEST-PLAN — Testing Plan

> **For agents:** This file defines the project's testing standards.
> All new code must have tests that meet these criteria.

---

## Testing Strategy

- **Unit tests:** Cover domain logic (e.g., SNOMED CT parser placeholders), Svelte components (using Vitest + @testing-library/svelte), and API route handlers.
- **Integration tests:** Verify the interaction between Express controllers and services in `siteq-pro-api`, and SvelteKit route behavior in `siteq-pro-web`.
- **E2E tests:** (Future scope) Not currently active in v0.1.0, but planned for UI flows (Login -> Dashboard -> Search Results).

## Testing Stack

| Tool | Purpose | Version |
|------|---------|---------|
| Vitest | Main test runner for both frontend and backend. | ^4.1.3 (Web), ^1.4.0 (API) |
| @testing-library/svelte | Component testing in the frontend. | ^5.3.1 |
| Supertest | API integration testing. | ^6.3.4 |
| JSDOM | DOM environment for frontend tests. | ^29.0.2 |

## Commands

```bash
# Backend (siteq-pro-api)
npm run test           # Run all tests
npm run test:coverage  # Run tests with coverage (excludes index.js)

# Frontend (siteq-pro-web)
npm run test:unit      # Run unit tests
npm run test:coverage  # Run tests with coverage (v8 provider)
```

## Coverage Criteria

- **Minimum coverage:** 80% (Mandatory for both repositories, enforced in CI).
- **Excluded files:** `siteq-pro-api/src/index.js` (entry point).

## Critical Cases (Must Always Have Tests)

- **Search Results Rendering:** Ensuring realistic domain entities (Researchers, Sites) are displayed correctly.
- **API Response Structure:** REST and GraphQL responses MUST match the defined JSON envelope.
- **Accessibility Compliance:** Testing ARIA attributes and keyboard focus management in components.
- **Environment Handling:** Verifying `.env` loading and usage in backend services.

## Naming Conventions

- **Files:** `*.test.ts` (Frontend), `*.test.js` (Backend).
- **Functions:** `test('should <behavior> when <condition>', ...)` or `describe(...) -> it(...)`.

## Test Data

- **Fixtures:** Hardcoded mock data in `siteq-pro-api/src/data/mock.js` and `siteq-pro-web/src/lib/types.ts`.
- **Mocks:** Extensive use of component mocks and API stubs for v0.1.0 to ensure independence of repositories.
- **Sensitive data:** NO real medical data; all entities are synthesized placeholders.
