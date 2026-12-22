import { c as createComponent, d as createAstro, m as maybeRenderHead, a as renderTemplate } from './astro/server-i9JiH1AB.js';
import 'kleur/colors';
import 'clsx';
import { e as es, a as en } from './es-B99rgxW0.js';

const $$Astro = createAstro();
const $$Contact = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Contact;
  const { lang = "en" } = Astro2.props;
  const { contact } = { en, es }[lang];
  return renderTemplate`${maybeRenderHead()}<section id="contact" class="contact-section" aria-labelledby="contact-heading"> <div class="container"> <h2 id="contact-heading" data-i18n="contact.heading">${contact.heading}</h2> <div class="contact-content"> <p class="contact-intro" data-i18n="contact.intro">${contact.intro}</p> <div class="contact-info"> <div class="contact-item"> <strong data-i18n="contact.labels.contact">Contact</strong> <div class="contact-item__content"> <span aria-hidden="true" class="contact-item__icon">📧</span> <a href="mailto:lbonillav7@gmail.com" class="contact-item__link">
lbonillav7@gmail.com
</a> </div> </div> <div class="contact-item"> <strong data-i18n="contact.labels.location">Location</strong> <div class="contact-item__content"> <span aria-hidden="true" class="contact-item__icon">📍</span> <span data-i18n="contact.location">San José, Costa Rica</span> </div> </div> <div class="contact-item"> <strong>LinkedIn</strong> <div class="contact-item__content"> <span aria-hidden="true" class="contact-item__icon">🔗</span> <a href="https://linkedin.com/in/luis-bonilla-villalobos/" aria-label="LinkedIn profile" target="_blank" rel="noopener" class="contact-item__link"> <span class="contact-item__text">LinkedIn Profile</span> </a> </div> </div> </div> </div> </div> </section>`;
}, "/mnt/ubuntu-data/projects/codebase/portfolio-codegraph/src/components/Contact.astro", void 0);

export { $$Contact as $ };
