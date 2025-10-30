# LanguageSelector.astro

**Purpose**: Client-side island responsible for switching locales and initializing the i18n runtime.

**Key Behaviors**:

- Renders a `select` control whose options carry flag emoji and locale metadata for display.
- On hydration, dynamically imports `/assets/js/core/i18n.js`, initializes translations, and wires event listeners.

**Dependencies**:

- Depends on the `I18n` class exported from `public/assets/js/core/i18n.js`.
- Intended to mount in layouts that require runtime language switching; ensure matching CSS styles exist.

**Accessibility**:

- Provides visually hidden label plus `aria-label` for clarity.
- Flag emoji should remain paired with textual abbreviations to support screen readers.

**Testing Guidance**:

- Unit: mock the `I18n` module and confirm `init` is called once on DOM ready.
- E2E: validate that selecting a locale triggers copy updates and persists preference if that feature is added later.

**SEO & Performance Notes**:

- Runs entirely on the client; load it only where locale switching is required to minimize hydration cost.
- Monitor bundle size of the i18n module to keep the low surface area philosophy.

**When to Extend**:

- Add persistence (e.g., localStorage) only after documenting expected behavior for bots and SSR fallback.
- For more locales, update both the select options and translation JSON files, keeping flags optional for accessibility.
