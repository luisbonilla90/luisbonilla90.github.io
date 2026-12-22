import { c as createComponent, d as createAstro, m as maybeRenderHead, b as addAttribute, a as renderTemplate } from './astro/server-i9JiH1AB.js';
import 'kleur/colors';
import 'clsx';
import { e as es, a as en } from './es-B99rgxW0.js';

const $$Astro = createAstro();
const $$Portfolio = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Portfolio;
  const { lang = "en" } = Astro2.props;
  const { heading, view_code: viewCode, projects } = { en, es }[lang].portfolio;
  return renderTemplate`${maybeRenderHead()}<section id="portfolio" class="portfolio-section" aria-labelledby="portfolio-heading"> <div class="container"> <h2 id="portfolio-heading" data-i18n="portfolio.heading">${heading}</h2> <div class="projects"> ${projects.map((project, i) => {
    const key = `portfolio.projects.${i}`;
    return renderTemplate`<article class="project-card"${addAttribute(`project-${project.id}`, "aria-labelledby")}> <div class="project-content"> <h3${addAttribute(`project-${project.id}`, "id")}>${project.title}</h3> <p class="project-category"${addAttribute(`${key}.category`, "data-i18n")}> ${project.category} </p> <p${addAttribute(`${key}.description`, "data-i18n")}>${project.description}</p> <ul class="project-highlights"> ${project.highlights.map((highlight, j) => renderTemplate`<li${addAttribute(`${key}.highlights.${j}`, "data-i18n")}>${highlight}</li>`)} </ul> <p class="project-credit"${addAttribute(`${key}.credit`, "data-i18n")}> ${project.credit} </p> <div class="project-tags"> ${project.technologies.map((technology) => renderTemplate`<span class="project-tag">${technology}</span>`)} </div> <a class="btn btn-primary"${addAttribute(project.url, "href")} target="_blank" rel="noopener"${addAttribute(`project-${project.id}`, "aria-describedby")} data-i18n="portfolio.view_code"> ${viewCode} </a> </div> </article>`;
  })} </div> </div> </section>`;
}, "/mnt/ubuntu-data/projects/codebase/portfolio-codegraph/src/components/Portfolio.astro", void 0);

export { $$Portfolio as $ };
