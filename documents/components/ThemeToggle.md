# ThemeToggle.astro

**Purpose**: Client-side island toggling between light and dark themes with minimal footprint.

**Key Behaviors**:

- Renders a single button exposing `aria-pressed` state and icon span updated by the theme manager.
- Imports `/assets/js/core/theme-manager.js` to manage CSS class changes and persistence.

**Dependencies**:

- Requires the `ThemeManager` module shipped under `public/assets/js/core/`.
- Should mount in layouts where theme switching is desired; ensure supporting CSS variables exist.

**Accessibility**:

- Button label clearly states its action and relies on `aria-pressed` for state announcement.
- Respect user preference via `prefers-color-scheme` inside the manager implementation.

**Testing Guidance**:

- Unit: mock `ThemeManager` to assert constructor invocation and error handling.
- Integration: run Playwright to verify theme toggles update DOM classes and persist selection (if implemented).

**SEO & Performance Notes**:

- Hydrated only where needed; avoid redundant mounts to keep hydration cost low.

**When to Extend**:

- Expose keyboard shortcuts only after documenting them and ensuring no conflicts.
- Add telemetry hooks if tracking theme adoption informs UX decisions.
