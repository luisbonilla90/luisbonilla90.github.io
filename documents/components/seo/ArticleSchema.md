# ArticleSchema.astro

**Purpose**: Emits structured data for blog posts using Schema.org `Article` to enhance search visibility.

**Key Behaviors**:

- Accepts props describing the article (title, description, author, dates, image, tags, URL).
- Normalizes URLs relative to `Astro.site` and falls back to sensible defaults.
- Serializes the schema object into inline JSON-LD.

**Dependencies**:

- Intended for use in blog post templates; ensure props come from the content collection metadata.
- Depends on `Astro.site` being configured in `astro.config.*` for accurate canonical URLs.

**Accessibility**:

- No UI; confirm referenced image paths include accessible alternatives on the page itself.

**Testing Guidance**:

- Unit: snapshot generated JSON-LD to ensure required fields exist and strings remain encoded.
- Integration: validate structured data via Google's Rich Results Test during CI.

**SEO & Performance Notes**:

- Ensures search engines understand article context, improving rich snippet eligibility.
- Keep tag list concise to avoid exceeding search metadata limits.

**When to Extend**:

- Add optional `publisher.logo` or `speakable` fields once assets are available.
- Localize person details if launching region-specific blog editions.
