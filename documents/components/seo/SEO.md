# SEO.astro

**Purpose**: Centralizes meta tags (standard, Open Graph, Twitter, hreflang) for pages and articles.

**Key Behaviors**:

- Accepts props describing page intent (title, description, language, canonical URL, article metadata).
- Computes safe fallbacks for canonical, alternate URLs, and truncated meta strings.
- Outputs a full set of meta tags including multi-language hreflang links and RSS reference.

**Dependencies**:

- Requires `Astro.site` to generate absolute URLs; imported in layouts or pages that need SEO coverage.

**Accessibility**:

- N/A visually, but ensure visible headings align with meta titles to prevent confusion for assistive users.

**Testing Guidance**:

- Unit: assert meta tag attributes for both article and non-article modes.
- Integration: verify canonical/hreflang values via automated lighthouse or custom assertions.

**SEO & Performance Notes**:

- Keeps metadata consistent across the site; adjust keywords carefully to avoid stuffing.
- Inline computation is server-side only, so no client runtime cost.

**When to Extend**:

- Add support for additional social platforms (e.g., LinkedIn) when needed.
- Update default images/titles when brand assets change.
