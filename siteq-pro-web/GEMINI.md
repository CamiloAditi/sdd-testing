# AGENTS.md - routines

### Reference Assets

Both repositories reference pre-existing design and mock assets located in `../mock/placeholder/`:

| File | Purpose |
|---|---|
| `.mock/placeholder/Login.html` | Visual reference for the login screen |
| `.mock/placeholder/dashboard.html` | Visual reference for the search/dashboard screen |
| `.mock/placeholder/search_result.html` | Visual reference for the search results screen |
| `.mock/placeholder/DESIGN.md` | Design system guidelines (typography, color, spacing, components) |

> These files already exist and must be used as the visual source of truth. Do not recreate them, also update the html variables like text to match with the context app.

---

## Instructions

- **Framework:** We use Svelte ^5.55.2 with Vite. Do not write legacy code.
- **Testing:** Any new component should has a test file
- **Styling:** Use always inline styles and follow `../mock/placeholder/DESIGN.md` as system guidelines (typography, color, spacing, components). Do not write custom CSS.
- **Enforcement:** Previous to finish run `/interface-design`
- **Changelog:** Use always `/changelog-generator`

---

## Notes

- Update the html mocks variables like text to match with the context app, this ONLY on the final html not in mock
- to avoid write legacy code, please refer to [Svelte-migration](https://svelte.dev/docs/svelte/v5-migration-guide)
