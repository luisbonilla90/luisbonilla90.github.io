# Portfolio Project - GitHub Copilot Instructions

## Context
Portfolio site for Luis Bonilla, software engineer. Tech stack: Astro, TypeScript, Node.js. Target: recruitment, showcase experience/skills. Team: PO (recruitment/marketing/UX expert), PM (critical path), Architect, Tech Lead (JS/TS/Node/Astro), Frontend Eng, QA.

## Architecture Rules
- Clean architecture: separate presentation (Astro components), domain logic, infrastructure
- SOLID principles (pragmatic): single responsibility, dependency inversion, composition over inheritance
- Node.js low surface area: narrow public APIs, minimal dependencies
- Design patterns only when justified: strategy, adapter, factory, observer
- TypeScript for type safety; enforce strict mode

## Code Quality
- Expressive names revealing intent (`getUserProfile` not `getData`)
- Functions <20 lines; extract helpers
- Pure functions when possible; isolate mutations
- Follow ESLint/Prettier config
- Comments explain "why" not "what"

## TDD Workflow
1. Write failing test (red)
2. Minimal implementation (green)
3. Refactor without breaking tests
- Unit tests: >80% coverage for core logic (Jest)
- Integration tests: component interaction, API contracts
- E2E tests: critical journeys, accessibility (Playwright)
- Mock external dependencies; deterministic tests

## Component Standards
- Every component has `documents/components/{Name}.md` with: purpose, behaviors, dependencies, accessibility, testing, SEO, extension guidance
- Update `documents/components/manifest.json` when adding/moving components
- Client islands (LanguageSelector, ThemeToggle): document hydration strategy, measure bundle impact
- Semantic HTML: `<nav>`, `<main>`, `<section>`, proper heading hierarchy

## Accessibility (WCAG 2.1 AA - Non-Negotiable)
- Keyboard navigation for all interactive elements
- Color contrast 4.5:1 (text), 3:1 (large text)
- ARIA labels, live regions, focus management
- Visible focus indicators
- Alt text for images; form labels for inputs
- Test with axe-core, Lighthouse (>90 score), manual screen reader validation

## SEO & Performance
- Localized content via `data-i18n`, hreflang tags for en/es
- Structured data: ArticleSchema, PersonSchema, FAQSchema, WebSiteSchema (`src/components/seo/`)
- Primary keywords: software engineer, technical lead, digital transformation, Node.js, React
- GEO signals: Costa Rica location in PersonSchema, bilingual capabilities
- Core Web Vitals targets: LCP <2.5s, INP <200ms, CLS <0.1
- Defer non-critical JS (use `load` event, dynamic import)
- Bundle budget: <200KB gzipped
- Static generation for above-the-fold content

## Content Structure
- Blog drafts: `Blog/` (markdown + YAML frontmatter: title, description, author, datePublished, tags, image, lang)
- Project journey: `historia/` (chronological decision logs, lessons learned)
- Documentation: `documents/` (architecture, ADRs, guides)
- Public docs: `docs/` (portfolio site content, resume)

## Testing Gates
Pre-merge checklist:
- All tests pass (unit, integration, e2e)
- Linting clean (ESLint, Prettier)
- TypeScript checks pass
- Lighthouse scores meet thresholds (Performance, Accessibility, SEO >90)
- axe-core accessibility audit clean
- Bundle size within budget
- Documentation updated

## Decision Escalation
- UX/copy changes → PO approval
- Timeline impact → PM coordination
- Architecture changes → Architect review, create ADR in `documents/adr/`
- Quality concerns → QA defines acceptance criteria

## Code Review Priority
1. Correctness: solves problem, handles edge cases?
2. Regressions: breaks existing functionality?
3. Tests: changes covered, meaningful tests?
4. Architecture: aligns with clean architecture?
5. Style: follows lint rules

## Key Files
- Component manifest: `documents/components/manifest.json`
- i18n locales: `public/locales/en.json`, `public/locales/es.json`
- SEO components: `src/components/seo/*.astro`
- Web Vitals: `src/components/WebVitals.astro` (deferred to post-load)
- Base layout: `src/layouts/BaseLayout.astro`

## Performance Budget
- JS bundle: <200KB gzipped
- TTI: <3.5s on 3G
- Lighthouse: >90 (Performance, Accessibility, SEO)

## Common Patterns
- i18n: Use `data-i18n` attributes, `data-i18n-aria-label` for ARIA
- Client islands: `<script is:inline>`, defer hydration when possible
- Schema.org: Import SEO components in page layouts
- Analytics: Web Vitals → Pirsch (custom events)

## Anti-Patterns to Avoid
- Keyword stuffing in content
- Hidden text or cloaking
- Over-engineering simple features
- Testing implementation details
- Premature optimization
- Blocking scripts on critical path
- Missing alt text or ARIA labels
- Skipping accessibility audit

## When Unsure
1. Check existing component docs: `documents/components/`
2. Review manifest for similar usage patterns
3. Consult testing guide: `TESTING_GUIDE.md`
4. Surface trade-offs to appropriate stakeholder
5. Document decision if architecture-significant
