# PersonSchema.astro

**Purpose**: Declares Schema.org `Person` metadata to describe the portfolio owner on profile pages.

**Key Behaviors**:

- Accepts props for name, job title, description, contact info, URL, image, and `sameAs` profiles.
- Builds JSON-LD with default fallbacks that reflect current public presence.

**Dependencies**:

- Usually paired with about/hero sections on pages where personal branding is key.
- Requires accurate `Astro.site` configuration to resolve URLs.

**Accessibility**:

- Indirect; ensure the visible profile content mirrors the structured data for transparency.

**Testing Guidance**:

- Unit: assert defaults render expected values and optional props override them correctly.
- SEO: add Rich Results validation to deployment checklist.

**SEO & Performance Notes**:

- Improves knowledge panel alignment and helps search engines map social links.

**When to Extend**:

- Include `alumniOf`, `worksFor`, or `award` fields when relevant assets and approvals are ready.
- Update default description when resume milestones change.
