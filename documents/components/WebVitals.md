# WebVitals.astro

**Purpose**: Defers Core Web Vitals measurement to post-load execution and reports metrics to Pirsch Analytics.

**Key Behaviors**:

- Listens for `window.load` before dynamically importing `web-vitals` ESM bundle.
- Sends metric data to `window.pirsch` custom events and logs critical metrics for debugging.

**Dependencies**:

- Included at the bottom of `BaseLayout.astro` to keep it off the critical rendering path.
- Requires global `pirsch` analytics script to be present; otherwise fails gracefully.

**Accessibility**:

- No direct user interface; ensure console logging remains informative without flooding production logs.

**Testing Guidance**:

- Unit: mock dynamic import to verify callback registration and analytics dispatch.
- Observability: monitor Pirsch dashboard for expected events and set alerts on missing metrics.

**SEO & Performance Notes**:

- Deferring import prevents negative impact on LCP/INP.
- Review the CDN URL periodically to pin versions or self-host if stability becomes an issue.

**When to Extend**:

- Add batching or additional analytics sinks if product analytics expands.
- Coordinate with SRE/analytics stakeholders before changing metric naming conventions.
