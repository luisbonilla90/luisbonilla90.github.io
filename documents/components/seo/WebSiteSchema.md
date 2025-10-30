# WebSiteSchema.astro

**Purpose**: Provides Schema.org `WebSite` JSON-LD to describe the overall site entity.

**Key Behaviors**:

- Accepts optional name/description props and defaults to portfolio identity.
- Serializes JSON-LD with author attribution and language coverage.

**Dependencies**:

- Best placed in the root layout or homepage to give crawlers global context.
- Uses `Astro.site` to resolve canonical URL.

**Accessibility**:

- No UI side-effects.

**Testing Guidance**:

- Unit: verify default values and ensure serialization updates when props change.
- SEO: include in structured data validation suite.

**SEO & Performance Notes**:

- Supports sitelink search boxes and brand recognition in SERPs.
- Lightweight and static.

**When to Extend**:

- Add `potentialAction` once an on-site search feature exists.
- Update copyright holder if company structure changes.
