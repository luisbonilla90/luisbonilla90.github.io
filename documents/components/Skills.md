# Skills.astro

**Purpose**: Summarizes technical competencies grouped by discipline to support quick recruiter scanning.

**Key Behaviors**:

- Divides skills into localized categories (frontend, backend, databases, devops, project management, collaboration).
- Emphasizes bilingual ability and leadership topics aligned with hiring priorities.

**Dependencies**:

- Strings live in locale JSON files; maintain parity between English and Spanish copies.

**Accessibility**:

- Uses structured lists (`ul`/`li`) under `h3` headings for screen-reader friendly scanning.
- Keep category titles short for efficient navigation.

**Testing Guidance**:

- Snapshot tests to ensure categories render reliably after translation updates.
- Lint translations to avoid typos across locales.

**SEO & Performance Notes**:

- Keywords feed into SEO for long-tail skill-based searches.
- Static markup keeps it trivial for crawlers and has no JS overhead.

**When to Extend**:

- Add proficiency tags or years of experience only if validated with Product Owner to avoid clutter.
- Consider linking specific skills to case studies once Portfolio entries go live.
