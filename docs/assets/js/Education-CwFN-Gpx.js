import { c as createComponent, d as createAstro, m as maybeRenderHead, b as addAttribute, a as renderTemplate } from './astro/server-i9JiH1AB.js';
import 'kleur/colors';
import 'clsx';
import { e as es, a as en } from './es-37jIV6NF.js';

const $$Astro$2 = createAstro();
const $$About = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$About;
  const { lang = "en" } = Astro2.props;
  const { about } = { en, es }[lang];
  return renderTemplate`${maybeRenderHead()}<section id="about" class="about-section" aria-labelledby="about-heading"> <div class="container"> <h2 id="about-heading" data-i18n="about.heading">${about.heading}</h2> <div class="about-content"> <p class="lead" data-i18n="about.lead">${about.lead}</p> <p data-i18n="about.content">${about.content}</p> </div> <div class="about-highlights"> ${Object.entries(about.highlights).map(([id, highlight]) => renderTemplate`<div class="highlight-item"> <h3> <span${addAttribute(highlight.aria_label, "aria-label")}${addAttribute(`about.highlights.${id}.aria_label`, "data-i18n-aria-label")}${addAttribute(`about.highlights.${id}.value`, "data-i18n")}> ${highlight.value} </span> </h3> <p${addAttribute(`about.highlights.${id}.label`, "data-i18n")}>${highlight.label}</p> </div>`)} </div> </div> </section>`;
}, "/mnt/ubuntu-data/projects/codebase/portfolio-codegraph/src/components/About.astro", void 0);

const $$Astro$1 = createAstro();
const $$Skills = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Skills;
  const { lang = "en" } = Astro2.props;
  const { skills } = { en, es }[lang];
  return renderTemplate`${maybeRenderHead()}<section id="skills" class="skills-section" aria-labelledby="skills-heading"> <div class="container"> <h2 id="skills-heading" data-i18n="skills.heading">${skills.heading}</h2> <div class="skills-grid"> ${skills.categories.map((category, i) => renderTemplate`<div class="skill-category"> <h3${addAttribute(`skills.categories.${i}.title`, "data-i18n")}>${category.title}</h3> <ul> ${category.items.map((item, j) => renderTemplate`<li${addAttribute(`skills.categories.${i}.items.${j}`, "data-i18n")}>${item}</li>`)} </ul> </div>`)} </div> </div> </section>`;
}, "/mnt/ubuntu-data/projects/codebase/portfolio-codegraph/src/components/Skills.astro", void 0);

const $$Astro = createAstro();
const $$Education = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Education;
  const { lang = "en" } = Astro2.props;
  const { education } = { en, es }[lang];
  return renderTemplate`${maybeRenderHead()}<section id="education" class="education-section" aria-labelledby="education-heading"> <div class="container"> <h2 id="education-heading" data-i18n="education.heading"> ${education.heading} </h2> <div class="education-item"> <h3 data-i18n="education.degree">${education.degree}</h3> <p data-i18n="education.institution">${education.institution}</p> </div> </div> </section>`;
}, "/mnt/ubuntu-data/projects/codebase/portfolio-codegraph/src/components/Education.astro", void 0);

export { $$About as $, $$Skills as a, $$Education as b };
