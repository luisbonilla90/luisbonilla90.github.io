# Hero.astro

**Purpose**: Serves as the primary fold introducing Luis Bonilla, presenting core value proposition and call-to-action pair.

**Key Behaviors**:

- Declares `h1`, subtitle, and tagline with `data-i18n` identifiers for locale swapping.
- Provides two CTAs: internal anchor to `#contact` and direct link to resume markdown under `docs/resume.md`.

**Dependencies**:

- Embedded within `BaseLayout` on the homepage after the warning banner.
- Relies on the resume document existing at the referenced path; keep link updated during migrations.

**Accessibility**:

- Buttons expose descriptive `aria-label` attributes and maintain logical focus order.
- Contact CTA uses anchor semantics to support keyboard scroll within page.

**Testing Guidance**:

- Unit: assert CTA href targets remain stable and i18n keys resolve expected text.
- Integration: track CTA click analytics via Web Vitals or analytics instrumentation to validate conversion targets.

**SEO & Performance Notes**:

- Contains primary keywords for search ranking; ensure copy matches metadata in `SEO.astro` to avoid consistency issues.
- Minimal client-side JavaScript ensures fast LCP.

**When to Extend**:

- If adding video or animation, guard with `prefers-reduced-motion` and lazy-load assets.
- Update tagline in coordination with marketing to keep message aligned with current offerings.
