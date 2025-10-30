# About.astro

**Purpose**: Introduces the portfolio owner with a bilingual friendly summary and impact metrics (years of experience, major companies, quality commitment).

**Key Behaviors**:

- Uses semantic landmarks (`section`, `h2`) and i18n data attributes to support dynamic translations.
- Highlights three quantitative achievements in a grid with accessible `aria-label` values.

**Dependencies**:

- Rendered inside `src/pages/index.astro` through `BaseLayout`.
- Relies on the global i18n runtime to replace `data-i18n` attributes at hydration time.

**Accessibility**:

- Section labelled by `about-heading`; highlight values expose `aria-label` text for screen readers.
- Keep numbers short and meaningful to avoid verbosity when read aloud.

**Testing Guidance**:

- Unit: render snapshot with both locales verifying `aria` attributes remain intact.
- Integration: ensure i18n runtime swaps copy without breaking layout and that focus order follows the DOM.

**SEO & Performance Notes**:

- Content surfaces critical keywords ("software engineer", "innovation", "digital transformation").
- Static section; no client JS which keeps it friendly for LCP.

**When to Extend**:

- Add another highlight by duplicating the `highlight-item` block and updating translations.
- For long-form bios prefer creating a dedicated article page and linking from here to keep the hero fold concise.
