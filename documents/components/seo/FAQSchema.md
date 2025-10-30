# FAQSchema.astro

**Purpose**: Provides Schema.org `FAQPage` JSON-LD for frequently asked question sections.

**Key Behaviors**:

- Accepts an array of question/answer pairs and maps them into the `mainEntity` collection.
- Outputs inline JSON-LD script tag suitable for search engines.

**Dependencies**:

- Works alongside any component that renders the visible FAQ content; ensure textual answers match the structured data.

**Accessibility**:

- No visual output; maintain accessible markup within the visible FAQ section separately.

**Testing Guidance**:

- Unit: verify JSON serialization and escaping for edge cases such as quotes in answers.
- SEO suite: run schema validation in CI to catch missing required fields.

**SEO & Performance Notes**:

- Enhances eligibility for FAQ rich results; avoid overloading with marketing copy to comply with search guidelines.
- Lightweight and static, so it does not impact rendering time.

**When to Extend**:

- Add support for multi-language FAQ arrays once translation workflow is defined.
- Consider deduplication logic if multiple FAQ blocks appear on a single page.
