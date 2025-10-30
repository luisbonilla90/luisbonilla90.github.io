# Blog Post Drafts

This directory contains blog post drafts in markdown format with YAML frontmatter. Once articles are reviewed and approved by the Product Owner, they move into the Astro content collection pipeline.

## Frontmatter Template

```yaml
---
title: "Article Title (max 60 chars for SEO)"
description: "Brief summary for meta tags and social previews (max 160 chars)"
author: "Luis Bonilla"
datePublished: "YYYY-MM-DD"
dateModified: "YYYY-MM-DD"
tags: ["javascript", "astro", "seo", "accessibility"]
image: "/assets/img/blog/article-cover.jpg"
lang: "en" # or "es"
---
```

## Naming Convention

Use date-prefixed filenames: `YYYY-MM-DD-article-slug.md`

Example: `2025-10-30-core-web-vitals-optimization.md`

## Writing Guidelines

- **Keywords**: Integrate primary keywords naturally in title, first paragraph, and headings
- **Structure**: Use semantic headings (H2, H3) for scanability
- **Code examples**: Include syntax highlighting; add accessible descriptions
- **Images**: Provide descriptive alt text; optimize for web (WebP preferred)
- **Links**: Internal links for SEO; external links with `rel="noopener"`
- **Localization**: Maintain content parity between English and Spanish versions

## Publishing Workflow

1. Draft article in this directory
2. Review with PO for tone, keywords, and UX alignment
3. QA reviews for technical accuracy and accessibility
4. Move to Astro content collection (`src/content/blog/`)
5. Generate `ArticleSchema` structured data
6. Update sitemap and RSS feed
7. Deploy and monitor Core Web Vitals

## SEO Best Practices

- Keep titles concise and keyword-focused
- Write compelling meta descriptions
- Use structured data for rich snippets
- Optimize images with alt text and proper sizing
- Interlink related articles
- Monitor Search Console for indexing status
