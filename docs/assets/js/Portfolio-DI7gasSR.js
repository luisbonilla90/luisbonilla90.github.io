import { c as createComponent, m as maybeRenderHead, b as addAttribute, a as renderTemplate } from './astro/server-i9JiH1AB.js';
import 'kleur/colors';
import 'clsx';
import { e as en } from './en-Bu7KrVuI.js';

const $$Portfolio = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<section id="portfolio" class="portfolio-section" aria-labelledby="portfolio-heading"> <div class="container"> <h2 id="portfolio-heading" data-i18n="portfolio.heading">${en.portfolio.heading}</h2> <div class="skills-grid"> ${en.portfolio.projects.map((project, i) => renderTemplate`<article class="skill-category"> <h3${addAttribute(`portfolio.projects.${i}.title`, "data-i18n")}>${project.title}</h3> <p${addAttribute(`portfolio.projects.${i}.description`, "data-i18n")}>${project.description}</p> <p><strong${addAttribute(`portfolio.projects.${i}.stack`, "data-i18n")}>${project.stack}</strong></p> </article>`)} </div> </div> </section>`;
}, "/mnt/ubuntu-data/projects/codebase/portfolio/src/components/Portfolio.astro", void 0);

export { $$Portfolio as $ };
