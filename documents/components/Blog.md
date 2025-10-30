# Blog.astro

**Purpose**: Reserves space for future blog content and communicates roadmap status to visitors.

**Key Behaviors**:

- Presents a semantic `section` with live region placeholder to announce forthcoming posts.
- Uses `data-i18n` hooks so the placeholder message translates without code changes.

**Dependencies**:

- Included in the homepage flow via `src/pages/index.astro`.
- Blog entries will ultimately source from `Blog/` markdown posts once the content pipeline is wired.

**Accessibility**:

- Placeholder sits inside `role="status"` with `aria-live="polite"` so screen readers get a gentle update.
- Keep heading hierarchy consistent to maintain navigable structure.

**Testing Guidance**:

- Snapshot the rendered markup per locale to ensure the placeholder remains accessible while content is not ready.
- End-to-end test once the CMS pipeline is ready to verify dynamic posts replace the placeholder gracefully.

**SEO & Performance Notes**:

- When real posts ship, ensure each card links to canonical article pages with proper structured data.
- Current placeholder is static, so impact on Core Web Vitals is negligible.

**When to Extend**:

- Replace the placeholder `div` with a loop that renders cards consumed from the content collection.
- Surface top-level categories or featured tags in coordination with the SEO strategy.
