import { c as createComponent, m as maybeRenderHead, b as addAttribute, a as renderTemplate } from './astro/server-i9JiH1AB.js';
import 'kleur/colors';
import 'clsx';
import { e as en } from './en-Bu7KrVuI.js';

const $$About = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<section id="about" class="about-section" aria-labelledby="about-heading"> <div class="container"> <h2 id="about-heading" data-i18n="about.heading">${en.about.heading}</h2> <div class="about-content"> <p class="lead" data-i18n="about.lead">${en.about.lead}</p> <p data-i18n="about.content">${en.about.content}</p> </div> <div class="about-highlights"> ${Object.entries(en.about.highlights).map(([key, item]) => renderTemplate`<div class="highlight-item"> <h3><span${addAttribute(`about.highlights.${key}.value`, "data-i18n")}>${item.value}</span></h3> <p${addAttribute(`about.highlights.${key}.label`, "data-i18n")}>${item.label}</p> </div>`)} </div> </div> </section>`;
}, "/mnt/ubuntu-data/projects/codebase/portfolio/src/components/About.astro", void 0);

const $$Skills = createComponent(($$result, $$props, $$slots) => {
  const categories = Object.entries(en.skills).filter(([key]) => key !== "heading");
  return renderTemplate`${maybeRenderHead()}<section id="skills" class="skills-section" aria-labelledby="skills-heading"> <div class="container"> <h2 id="skills-heading" data-i18n="skills.heading">${en.skills.heading}</h2> <div class="skills-grid"> ${categories.map(([key, category]) => renderTemplate`<div class="skill-category"> <h3${addAttribute(`skills.${key}.title`, "data-i18n")}>${category.title}</h3> <ul> ${category.items.map((item, i) => renderTemplate`<li${addAttribute(`skills.${key}.items.${i}`, "data-i18n")}>${item}</li>`)} </ul> </div>`)} </div> </div> </section>`;
}, "/mnt/ubuntu-data/projects/codebase/portfolio/src/components/Skills.astro", void 0);

const $$Education = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<section id="education" class="education-section" aria-labelledby="education-heading"> <div class="container"> <h2 id="education-heading" data-i18n="education.heading">
Education
</h2> <div class="education-item"> <h3 data-i18n="education.degree">${en.education.degree}</h3> <p data-i18n="education.institution">${en.education.institution}</p> </div> </div> </section>`;
}, "/mnt/ubuntu-data/projects/codebase/portfolio/src/components/Education.astro", void 0);

export { $$About as $, $$Skills as a, $$Education as b };
