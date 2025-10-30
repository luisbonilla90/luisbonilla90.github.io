# Portfolio.astro

**Purpose**: Communicates ongoing and upcoming project showcases with a placeholder until content is published.

**Key Behaviors**:

- Outputs a localized heading and status message letting visitors know that case studies are in progress.
- Uses a polite live region to avoid jarring announcements while keeping users informed.

**Dependencies**:

- Lives on the homepage; future integration will source project data from content collections or CMS feeds.

**Accessibility**:

- Placeholder emoji is marked `aria-hidden` so only textual status is announced.
- Maintain a clear heading to support quick navigation via screen-reader landmarks.

**Testing Guidance**:

- Snapshot tests per locale verifying the placeholder fallback remains intact.
- When real projects appear, test that cards expose descriptive links and alt text for any media.

**SEO & Performance Notes**:

- Once populated, ensure each project links to canonical detail pages with `SEO.astro` metadata.
- Current placeholder has negligible performance impact.

**When to Extend**:

- Coordinate with Product Owner when prioritizing which projects to feature based on recruitment focus.
- Consider adding filters or tags after confirming performance impact and analytics goals.
