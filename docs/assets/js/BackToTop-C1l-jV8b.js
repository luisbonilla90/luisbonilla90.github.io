import { c as createComponent, a as renderTemplate, m as maybeRenderHead, d as createAstro, b as addAttribute } from './astro/server-i9JiH1AB.js';
import 'kleur/colors';
import 'clsx';
import { e as es, a as en } from './es-B99rgxW0.js';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$SiteWarning = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate(_a || (_a = __template(["<!-- Under construction warning banner -->", '<div class="site-warning" id="site-warning" role="status" aria-live="polite" aria-label="Site under construction"> <div class="warning-content"> <span class="warning-icon" aria-hidden="true">\u26A0\uFE0F</span> <p> <strong data-i18n="site_warning.text">This site is under construction:</strong> <span data-i18n="site_warning.description">Some sections may be incomplete or currently under\n        development.</span> </p> </div> <div class="warning-actions"> <button class="btn-close" id="dismiss-warning" aria-label="Dismiss warning" data-i18n="site_warning.dismiss">\nDismiss\n</button> </div> </div> <script>\n  // Dismissible site warning - persists dismissal in sessionStorage\n  (function () {\n    const key = "siteWarningDismissed_v1";\n    const banner = document.getElementById("site-warning");\n    const btn = document.getElementById("dismiss-warning");\n\n    try {\n      if (sessionStorage && sessionStorage.getItem(key) === "true") {\n        if (banner) {\n          banner.style.display = "none";\n        }\n      }\n    } catch (_e) {\n      // ignore localStorage errors (e.g., private mode)\n    }\n\n    if (btn && banner) {\n      btn.addEventListener("click", function () {\n        banner.style.display = "none";\n        try {\n          if (sessionStorage) {\n            sessionStorage.setItem(key, "true");\n          }\n        } catch (_err) {\n          // ignore\n        }\n      });\n    }\n  })();\n<\/script>'])), maybeRenderHead());
}, "/mnt/ubuntu-data/projects/codebase/portfolio-codegraph/src/components/SiteWarning.astro", void 0);

const $$Astro$1 = createAstro();
const $$Hero = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Hero;
  const { lang = "en" } = Astro2.props;
  const { hero } = { en, es }[lang];
  return renderTemplate`${maybeRenderHead()}<section id="hero" class="hero-section" aria-labelledby="hero-title"> <div class="container"> <h1 id="hero-title" class="hero-title" data-i18n="hero.title">${hero.title}</h1> <p class="hero-subtitle" data-i18n="hero.subtitle">${hero.subtitle}</p> <p class="hero-tagline" data-i18n="hero.tagline">${hero.tagline}</p> <div class="hero-cta"> <a href="#contact" class="btn btn-primary" aria-label="Navigate to contact section" data-i18n-aria-label="hero.aria_labels.cta_contact" data-i18n="hero.cta_contact">Get In Touch</a> <a${addAttribute(`/resume/Luis_Bonilla_Resume_${lang}.pdf`, "href")} id="download-resume-btn" class="btn btn-secondary"${addAttribute(hero.aria_labels.cta_resume, "aria-label")} data-i18n-aria-label="hero.aria_labels.cta_resume"> <span aria-hidden="true">📄</span> <span data-i18n="hero.cta_resume">Resume</span> </a> </div> <div class="hero-contact"> <p> <span aria-hidden="true">📍</span> <span data-i18n="hero.location">San José, Costa Rica</span> </p> <p> <span aria-hidden="true">📧</span> <a href="mailto:lbonillav7@gmail.com">lbonillav7@gmail.com</a> </p> </div> </div> </section>`;
}, "/mnt/ubuntu-data/projects/codebase/portfolio-codegraph/src/components/Hero.astro", void 0);

const $$Astro = createAstro();
const $$Experience = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Experience;
  const { lang = "en" } = Astro2.props;
  const { experience } = { en, es }[lang];
  return renderTemplate`${maybeRenderHead()}<section id="experience" class="experience-section" aria-labelledby="experience-heading"> <div class="container"> <h2 id="experience-heading" data-i18n="experience.heading"> ${experience.heading} </h2> <div class="experience-timeline" role="list"> ${experience.jobs.map((job, i) => {
    const key = `experience.jobs.${i}`;
    return renderTemplate`<article class="experience-item" role="listitem"> <div class="experience-header"> <h3${addAttribute(`${key}.title`, "data-i18n")}>${job.title}</h3> ${job.company && renderTemplate`<span class="experience-company"${addAttribute(`${key}.company`, "data-i18n")}> ${job.company} </span>`} <span class="experience-period"${addAttribute(`${key}.period`, "data-i18n")}> ${job.period} </span> </div> <ul class="experience-highlights"> ${job.highlights.map((highlight, j) => renderTemplate`<li${addAttribute(`${key}.highlights.${j}`, "data-i18n")}>${highlight}</li>`)} </ul> </article>`;
  })} </div> </div> </section>`;
}, "/mnt/ubuntu-data/projects/codebase/portfolio-codegraph/src/components/Experience.astro", void 0);

const $$Blog = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<section id="blog" class="blog-section" aria-labelledby="blog-heading"> <div class="container"> <h2 id="blog-heading" data-i18n="blog.heading">Blog</h2> <div class="posts"> <div class="blog-placeholder" role="status" aria-live="polite"> <p> <span aria-hidden="true">📝</span> <span data-i18n="blog.placeholder">Blog posts and technical articles coming soon.</span> </p> </div> </div> </div> </section>`;
}, "/mnt/ubuntu-data/projects/codebase/portfolio-codegraph/src/components/Blog.astro", void 0);

const $$BackToTop = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<button id="back-to-top-btn" class="back-to-top" type="button" aria-label="Scroll back to top of page" data-i18n-aria-label="header.aria_labels.back_to_top" aria-hidden="true" tabindex="-1"> <span class="back-to-top-icon" aria-hidden="true">↑</span> </button>`;
}, "/mnt/ubuntu-data/projects/codebase/portfolio-codegraph/src/components/BackToTop.astro", void 0);

export { $$SiteWarning as $, $$Hero as a, $$Experience as b, $$Blog as c, $$BackToTop as d };
