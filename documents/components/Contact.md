# Contact.astro

**Purpose**: Encourages direct outreach with a concise summary of collaboration style and preferred contact channels.

**Key Behaviors**:

- Structured with semantic grouping to present intro copy followed by actionable contact methods.
- Leverages `data-i18n` attributes for localized copy while keeping iconography purely decorative.

**Dependencies**:

- Displayed on the homepage; localized strings sourced from `locales/*.json`.
- Icons rely on plain text emojis to minimize asset payload.

**Accessibility**:

- Contact links use descriptive labels (`aria-label` for LinkedIn) and consistent focus order.
- Emojis are wrapped with `aria-hidden` to prevent duplicate announcements.

**Testing Guidance**:

- Unit: validate mailto and LinkedIn href values plus locale swapping in Astro component tests.
- UX regression: run Playwright to ensure external link opens in new tab with `rel="noopener"` enforced.

**SEO & Performance Notes**:

- Email and location keywords reinforce GEO signals.
- Keep copy concise to avoid diluting focus keywords defined in the hero and about sections.

**When to Extend**:

- Add a contact form only after defining spam mitigation and backend workflow per SDLC review.
- For additional social profiles, include analytics tagging to monitor conversions.
