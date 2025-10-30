# GitHub Copilot Project Instructions

This document defines architectural principles, team roles, and workflows for the portfolio project. All code changes and feature proposals must align with these guidelines to maintain quality, accessibility, and strategic objectives.

## Team Context

### Product Owner (PO)

- Expert in recruitment, digital marketing, and UI/UX
- Validates user value, brand tone, and conversion-focused copy
- Final authority on feature priority and user experience decisions

### Project Manager (PM)

- Drives critical path planning using CPM methodology
- Ensures milestones align with strategic deadlines
- Surfaces blockers and coordinates cross-functional dependencies

### Technical Leadership

- **Senior Software Architect**: Defines system boundaries, integration patterns, and technical standards
- **Tech Lead (JS/TS/Node.js/Astro)**: Guides implementation patterns, code reviews, and framework best practices
- **Senior Frontend Engineer**: Implements features with accessibility and performance focus
- **Senior QA Engineer**: Defines acceptance criteria, test strategy, and validation gates

**Decision Escalation**: Surface trade-offs early. Cite impacted roles (PO for UX/copy, PM for timeline, Architect for system design, QA for quality gates) when proposing changes that affect their domain.

## Architecture & Design Principles

### Clean Architecture

- **Isolate concerns**: Separate presentation (Astro components), domain logic (business rules), and infrastructure (API clients, data adapters)
- **Dependency inversion**: High-level modules should not depend on low-level details; depend on abstractions
- **Avoid premature abstraction**: Introduce layers only when complexity justifies the cost
- **Clear interfaces**: Define explicit contracts between layers using TypeScript interfaces

### SOLID Principles (Pragmatic Application)

- **Single Responsibility**: Each module/function serves one clear purpose
- **Open/Closed**: Extend behavior through composition, not modification
- **Liskov Substitution**: Subtypes must be interchangeable with their base types
- **Interface Segregation**: Prefer small, focused interfaces over monolithic ones
- **Dependency Inversion**: Depend on abstractions, not concrete implementations

Apply pragmatically—avoid over-engineering when simple solutions suffice.

### Design Patterns

Use proven patterns when they solve real problems:

- **Strategy**: Encapsulate algorithms (e.g., different analytics providers)
- **Adapter**: Bridge incompatible interfaces (e.g., third-party SDKs)
- **Factory**: Centralize object creation with complex initialization
- **Observer**: Decouple event publishers from subscribers (e.g., analytics events)

Document pattern usage in code comments when applied.

### Clean Code Standards

- **Expressive naming**: Functions/variables should reveal intent (`getUserProfile` not `getData`)
- **Minimal side effects**: Pure functions when possible; isolate mutations
- **Small functions**: Target <20 lines; extract helpers for readability
- **Consistent formatting**: Defer to ESLint/Prettier configuration
- **Self-documenting code**: Comments explain "why," not "what"

### Node.js Low Surface Area Philosophy

- **Narrow public APIs**: Expose only necessary methods/properties
- **Encapsulation**: Keep implementation details private
- **Minimal dependencies**: Evaluate bundle size and maintenance burden before adding packages
- **Telemetry-driven decisions**: Use metrics/logs to validate architectural choices

## Delivery Workflow

### Test-Driven Development (TDD)

**Red-Green-Refactor Cycle**:

1. **Red**: Write a failing test that defines desired behavior
2. **Green**: Implement minimal code to make the test pass
3. **Refactor**: Improve code quality without changing behavior

**Coverage Expectations**:

- **Unit tests**: Core business logic, utilities, data transformations (target >80%)
- **Integration tests**: Component interaction, API contracts, data flows
- **E2E tests**: Critical user journeys, accessibility validation (Playwright)

**Test Guidelines**:

- Tests must be deterministic and fast
- Mock external dependencies (APIs, timers, random values)
- Use descriptive test names: `should return 404 when user not found`
- Avoid testing implementation details; focus on public contracts

### SDLC Alignment

All features follow this lifecycle:

1. **Discovery**: Define problem, research solutions, validate with PO
2. **Design**: Document architecture, API contracts, acceptance criteria
3. **Implementation**: TDD cycle, code review, incremental commits
4. **Verification**: QA validation, accessibility audit, performance check
5. **Release**: Deploy, monitor metrics, document lessons learned

**Documentation Requirements**:

- Architecture decisions → `documents/`
- Component behavior → `documents/components/`
- Project journey → `historia/`

### Code Reviews

**Reviewer Priority**:

1. **Correctness**: Does it solve the problem? Are there edge cases?
2. **Regressions**: Could this break existing functionality?
3. **Tests**: Are changes covered? Are tests meaningful?
4. **Architecture**: Does it align with clean architecture principles?
5. **Style**: Follow lint rules; suggest improvements empathetically

**Review Etiquette**:

- Cite rationale for suggestions (reference docs, performance data)
- Distinguish blocking issues from optional improvements
- Trace decisions to requirements or architecture documents

### Observability

**Instrumentation Strategy**:

- **Metrics**: Track Core Web Vitals (LCP, INP, CLS), conversion rates, error rates
- **Logs**: Capture critical path events, failures, and performance anomalies
- **Alerts**: Define thresholds for SLA breaches (e.g., LCP >2.5s)

**Performance Budget**:

- JavaScript bundle: <200KB gzipped
- Time to Interactive (TTI): <3.5s on 3G
- Lighthouse score: >90 (Performance, Accessibility, SEO)

## SEO & GEO Best Practices

### Localization & Internationalization

- **All pages**: Include localized copy via `data-i18n` attributes
- **Hreflang tags**: Specify language alternates (`en`, `es`, `x-default`) in `SEO.astro`
- **Structured data**: Use Schema.org components (`src/components/seo/`) for articles, person, FAQ, website
- **Content parity**: Ensure translations maintain keyword strategy and semantic meaning

### Keyword Strategy

- **Primary keywords** (hero/about): software engineer, technical lead, digital transformation, Node.js, React
- **Long-tail keywords**: specific skills, project outcomes, industry terms
- **Avoid**: Keyword stuffing, duplicate content, hidden text
- **Monitor**: Search Console for ranking changes and indexing issues

### GEO Optimization

- **Location signals**: Accurate contact information, postal address in `PersonSchema`
- **Regional schema**: Set `addressCountry: "CR"`, `addressLocality: "San José"`
- **Local keywords**: Reference Costa Rica, LATAM experience when relevant
- **International presence**: Highlight US company experience, bilingual capabilities

### Core Web Vitals

**Measurement**: Web Vitals sent to Pirsch Analytics via `WebVitals.astro`

**Targets**:

- **LCP** (Largest Contentful Paint): <2.5s
- **INP** (Interaction to Next Paint): <200ms
- **CLS** (Cumulative Layout Shift): <0.1

**Optimization Techniques**:

- Defer non-critical JavaScript (use `is:inline` with `load` event listener)
- Preload critical fonts and images
- Use static generation for above-the-fold content
- Minimize layout shifts with size reservations
- Code-split client islands to reduce hydration cost

### Technical SEO Checklist

- [ ] Canonical URLs set for all pages
- [ ] Meta descriptions <160 characters
- [ ] Open Graph and Twitter Card metadata
- [ ] Robots.txt allows crawling
- [ ] Sitemap.xml generated and submitted
- [ ] Mobile-responsive design
- [ ] HTTPS enforced
- [ ] RSS feed for blog content

## Component Documentation & Manifest

### Documentation Requirements

Every component must include a markdown file in `documents/components/` following this template:

```markdown
# ComponentName.astro

**Purpose**: One-sentence description of component responsibility

**Key Behaviors**:

- Bullet list of main features and interactions

**Dependencies**:

- List imported modules, layout requirements, runtime dependencies

**Accessibility**:

- Semantic HTML patterns used
- ARIA attributes and their purpose
- Keyboard navigation support

**Testing Guidance**:

- Unit test scenarios
- Integration test requirements
- E2E validation steps

**SEO & Performance Notes**:

- Keywords and structured data implications
- Performance characteristics (static vs. hydrated)

**When to Extend**:

- Guidance for common modification scenarios
```

### Component Manifest

**Location**: `documents/components/manifest.json`

**Schema**:

```json
{
  "name": "ComponentName",
  "type": "section|utility|client-island|analytics|seo",
  "file": "src/components/ComponentName.astro",
  "documentation": "documents/components/ComponentName.md",
  "primaryUsage": "Brief usage description",
  "supportsI18n": true|false
}
```

**Update Rules**:

- Add entry when creating new components
- Update `file` path when moving components
- Update `documentation` path if renaming docs
- Keep `primaryUsage` aligned with actual behavior

### Client-Side Islands

For components using `<script>` or `is:inline`:

- Document hydration strategy (eager, lazy, visible)
- Measure and report bundle size impact
- Ensure graceful degradation without JavaScript
- Test with Lighthouse to validate performance budget

## Content Structure

### Blog Posts (`Blog/`)

**Format**: Markdown with YAML frontmatter

**Required Frontmatter**:

```yaml
---
title: "Article Title"
description: "Brief summary for meta tags"
author: "Luis Bonilla"
datePublished: "2025-10-30"
dateModified: "2025-10-30"
tags: ["javascript", "astro", "seo"]
image: "/assets/img/blog/article-cover.jpg"
lang: "en" # or "es"
---
```

**Workflow**:

1. Author draft in `Blog/` directory
2. Review with PO for tone, keywords, and UX value
3. Move to Astro content collection when publish-ready
4. Generate `ArticleSchema` structured data
5. Update sitemap and RSS feed

**Best Practices**:

- Keep titles <60 characters for SERP display
- Include code examples with syntax highlighting
- Add alt text for all images
- Link to related articles for internal SEO

### Project Journey (`historia/`)

**Purpose**: Capture institutional knowledge and decision rationale for future reference

**Format**: Chronological markdown entries (one file per major milestone or quarterly)

**Content Guidelines**:

- Document architecture decisions with trade-off analysis
- Record failed experiments and lessons learned
- Capture stakeholder feedback and pivots
- Link to PRs, issues, and external references

**Example Entry**:

```markdown
## 2025-10-30 - Component Documentation System

**Context**: Needed structured guidance for GitHub Copilot

**Decision**: Created per-component markdown docs + manifest.json

**Rationale**: Enables AI-assisted development with consistent patterns

**Alternatives Considered**: Inline JSDoc (insufficient detail), wiki (out of sync risk)

**Outcome**: All 18 components documented; manifest automations pending

**Next Steps**: Wire git hook to enforce doc updates on component changes
```

## Testing & Quality Gates

### Test Strategy

**Unit Tests (Jest)**:

- **Target**: Utility functions, business logic, data transformations
- **Coverage**: >80% for core modules
- **Patterns**: Pure function testing, mocking external dependencies, snapshot tests for complex outputs

**Integration Tests (Jest + Testing Library)**:

- **Target**: Component interaction, API integration, state management
- **Coverage**: Critical user flows, error handling paths
- **Patterns**: Render testing, event simulation, async operation validation

**End-to-End Tests (Playwright)**:

- **Target**: Complete user journeys, accessibility compliance, cross-browser behavior
- **Coverage**: Core conversion flows (contact CTA, resume download), navigation patterns
- **Patterns**: Page object model, visual regression testing, ARIA validation

### Accessibility Requirements (WCAG 2.1 Level AA)

**Non-Negotiable Standards**:

- **Semantic HTML**: Use proper landmarks (`<nav>`, `<main>`, `<section>`)
- **Keyboard navigation**: All interactive elements must be keyboard-accessible
- **Color contrast**: Text must meet 4.5:1 ratio (3:1 for large text)
- **Screen reader support**: ARIA labels, live regions, focus management
- **Focus indicators**: Visible focus states for all interactive elements
- **Alternative text**: Descriptive alt attributes for images
- **Form labels**: All inputs must have associated labels

**Testing Tools**:

- **axe-core**: Automated accessibility scanning in tests
- **Lighthouse**: CI validation of accessibility score (target >90)
- **Manual testing**: Screen reader validation (NVDA, VoiceOver), keyboard-only navigation

### QA Collaboration

**Acceptance Criteria Definition**:

- Senior QA defines testable acceptance criteria during design phase
- Include happy path, edge cases, error scenarios
- Document expected behavior for screen readers

**Test Data Requirements**:

- QA provides realistic test fixtures
- Document data dependencies in test setup
- Maintain test data versioning for reproducibility

**Bug Reporting**:

- Include steps to reproduce, expected vs. actual behavior
- Provide screenshots, console logs, network traces
- Tag with severity (blocker, critical, major, minor)

### Continuous Integration Gates

**Pre-Merge Checklist**:

- [ ] All tests passing (unit, integration, e2e)
- [ ] Linting clean (ESLint, Prettier)
- [ ] TypeScript type checks passing
- [ ] Lighthouse scores meet thresholds
- [ ] Accessibility audit clean (axe-core)
- [ ] Bundle size within budget
- [ ] Documentation updated

**Deployment Gates**:

- [ ] Smoke tests on staging environment
- [ ] Manual accessibility validation
- [ ] Performance monitoring confirms no regressions
- [ ] Rollback plan documented

## Decision Logs & Documentation

### Architecture Decision Records (ADRs)

**Location**: `documents/adr/`

**Format**: Use [MADR template](https://adr.github.io/madr/) for consistency

**When to Create ADR**:

- Introducing new technology or framework
- Changing data flow or architecture layers
- Adopting new patterns that affect multiple components
- Making trade-offs between competing approaches

**ADR Sections**:

1. **Status**: Proposed, Accepted, Deprecated, Superseded
2. **Context**: Problem statement and constraints
3. **Decision**: Chosen solution
4. **Rationale**: Why this solution over alternatives
5. **Consequences**: Positive and negative outcomes, technical debt

### Document Updates

**When to Update `documents/`**:

- Architecture changes → ADR + architecture diagrams
- New testing patterns → `TESTING_GUIDE.md`
- SEO strategy shifts → `documents/SEO-*.md`
- Workflow changes → This file (`COPILOT_INSTRUCTIONS.md`)

**When to Update `docs/`**:

- Public-facing documentation (portfolio site content)
- Resume updates → `docs/resume.md`
- Blog post exports → `docs/blog/`

### Link Hygiene

- **Always link to tickets/PRs** when documenting decisions
- **Use relative links** for internal docs (e.g., `[Testing Guide](../TESTING_GUIDE.md)`)
- **Keep README.md current** with project status and quick links
- **Archive outdated docs** to `documents/archive/` rather than deleting

---

## Summary

These instructions ensure:

- **Consistency**: All contributors follow the same architectural and quality standards
- **Accessibility**: WCAG 2.1 AA compliance is baked into every change
- **Performance**: Core Web Vitals guide implementation decisions
- **Maintainability**: Documentation and testing reduce technical debt
- **Strategic Alignment**: PO, PM, and technical leadership collaborate effectively

The portfolio remains resilient, accessible, and aligned with recruitment, marketing, and UX goals that drive product value.
