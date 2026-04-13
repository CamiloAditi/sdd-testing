# Connect to backend

## References

always read `@./GEMINI.md`

## 1. Requirements

---

### REQ-01 —  Frontend connection to siteq-pro-api

**Purpose:** now we have the `siteq-pro-web` repository, I want connect this app with `../siteq-pro-api`, interacting with its grahpql

**User Story:**
> As a developer, I want to the front end connects with backend and consume the backend enpoints on the ui

#### Acceptance Criteria

| ID | Condition | Expectation |
|---|---|---|
| AC-01.1 | When `npm run dev` is executed in `siteq-pro-web` | The app SHALL start without errors and be accessible in the browser |
| AC-01.2 | When navigating to `/dashboard` | A **Dashboard / Search Page** SHALL make a search and the backend must get the data |
| AC-01.3 | After make a search on `/dashboard` | the system must redict me to `/search-result` and load the api response |
| AC-01.4 | When running the test suite | Code coverage SHALL meet or exceed **80%** |

---

## Implementation Notes

- ensure Graph Ql `queries` and `mutations` exist previosly
