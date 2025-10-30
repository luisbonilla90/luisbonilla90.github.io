# Experience.astro

**Purpose**: Communicates professional trajectory with a timeline of key roles and quantified achievements.

**Key Behaviors**:

- Renders an ordered set of `article` items acting as a timeline with localized content.
- Highlights metrics such as coverage percentages, toolchains, and recognition to boost credibility.

**Dependencies**:

- Consumes copy from `locales` files; numbers and technologies should remain synchronized with resume artifacts.
- Styled via global CSS timeline classes defined under `src/styles`.

**Accessibility**:

- Timeline uses `role="list"`/`role="listitem"` pairings to ensure assistive technologies convey grouping.
- Dates expressed with `<time>` elements, improving parsing for screen readers and SEO crawlers.

**Testing Guidance**:

- Integration: verify all timeline entries render across locales and maintain chronological order.
- Visual regression: monitor layout across breakpoints since timeline relies on CSS grid/flex behaviors.

**SEO & Performance Notes**:

- Rich text includes strategic keywords ("digital transformation", "technical lead", "TDD").
- Static markup with no runtime JS keeps layout paint fast.

**When to Extend**:

- Add new experiences at the top to keep recent work prominent; update analytics goals to reflect new CTAs if added.
- For detailed case studies, link out to dedicated blog posts or the `Portfolio` section rather than overloading this view.
