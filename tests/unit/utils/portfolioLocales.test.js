/**
 * Unit Tests for portfolio projects in the locale files
 * Both languages must describe the same projects, or i18n leaves mixed-language cards
 */

import fs from 'fs';
import path from 'path';

const load = (lang) =>
  JSON.parse(
    fs.readFileSync(path.join(process.cwd(), `public/locales/${lang}.json`), 'utf-8')
  ).portfolio;

describe('Portfolio locales', () => {
  const en = load('en');
  const es = load('es');

  it('should list the same projects, links and technologies in both languages', () => {
    const shared = ({ id, title, url, technologies, highlights }) => ({
      id, title, url, technologies, highlightCount: highlights.length,
    });

    expect(es.projects.map(shared)).toEqual(en.projects.map(shared));
  });

  it.each([['en', en], ['es', es]])('should have complete texts in %s', (_lang, portfolio) => {
    expect(portfolio.heading).toBeTruthy();
    expect(portfolio.view_code).toBeTruthy();
    portfolio.projects.forEach((project) => {
      expect(project.category).toBeTruthy();
      expect(project.description).toBeTruthy();
      expect(project.credit).toBeTruthy();
    });
  });

  it('should include codegraph-mcp with its GitHub link', () => {
    const project = en.projects.find(({ id }) => id === 'codegraph-mcp');

    expect(project.url).toBe('https://github.com/luisbonilla90/codegraph-mcp');
  });
});
