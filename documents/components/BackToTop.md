# BackToTop.astro

**Purpose**: Provides a minimal button that scrolls the viewport to the top on mobile layouts.

**Key Behaviors**:

- Uses semantic `button` element with `aria-hidden` defaults; visibility toggled by companion script inside `assets/js/main.js`.
- Hides from keyboard navigation until the page script toggles `aria-hidden` and `tabindex` based on scroll position.

**Dependencies**:

- Mounted within `src/pages/index.astro` near the footer.
- Requires `assets/js/main.js` intersection observer logic to activate and bind scroll handlers.

**Accessibility**:

- Button text is symbolic (`↑`), so keep the `aria-label` translation maintained in the locale JSON files.
- Ensure focus handling returns to top without trapping assistive technology users.

**Testing Guidance**:

- Integration: simulate scroll events in Playwright to confirm the button appears, is focusable, and triggers `window.scrollTo`.
- Accessibility: validate with axe-core that invisible state does not expose redundant focusable controls.

**SEO & Performance Notes**:

- No impact on SEO; keep inline script lightweight to avoid layout shifts.

**When to Extend**:

- If enabling desktop visibility, adjust the observer thresholds and ensure responsive spacing.
- Consider adding reduced motion support by honoring `prefers-reduced-motion` before animating scroll.
