# Education.astro

**Purpose**: Highlights formal education credentials in a focused, localized section.

**Key Behaviors**:

- Exposes a single education item with `data-i18n` keys for both degree and institution.
- Provides a short, scannable layout that complements professional experience.

**Dependencies**:

- Imported by the homepage; translations live in the locale JSON files.

**Accessibility**:

- Uses `section`/`h2`/`h3` hierarchy to support quick navigation.
- Keep degree text succinct to prevent verbose screen reader output.

**Testing Guidance**:

- Snapshot tests per locale to ensure translation keys render correctly and no hard-coded text slips through.

**SEO & Performance Notes**:

- Reinforces expertise keywords; avoid duplicate content by keeping one authoritative mention of each credential.

**When to Extend**:

- If multiple degrees are added, wrap them in a list and ensure chronological ordering.
- Add certifications in a separate component if they require richer metadata.
