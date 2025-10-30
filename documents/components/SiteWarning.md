# SiteWarning.astro

**Purpose**: Displays a transient construction warning banner with dismissal persistence per session.

**Key Behaviors**:

- Injects a warning banner with `role="status"` and a dismiss button.
- Inline script persists dismissal to `sessionStorage` using a feature-safe try/catch block.

**Dependencies**:

- Present at the top of the homepage; styling provided by global warning classes.

**Accessibility**:

- Banner announces status changes via `aria-live="polite"`; dismissal button carries a descriptive label.
- Ensure color contrast meets WCAG AA when updating styles.

**Testing Guidance**:

- Unit: mock `sessionStorage` to verify persistence key `siteWarningDismissed_v1` toggles correctly.
- Integration: simulate button click in Playwright ensuring banner hides and stays hidden on reload within same session.

**SEO & Performance Notes**:

- Inline script is small and executes once; avoid adding heavy logic that could slow initial render.

**When to Extend**:

- Update message in coordination with PM when major site changes occur; increment storage key version if behavior changes.
- Consider persisting to `localStorage` for multi-session retention only after confirming UX expectations across locales.
