/**
 * Unit Tests for locale parity
 * A key missing in one language leaves the other language's text on the page
 */

import fs from 'fs';
import path from 'path';

const load = (lang) =>
  JSON.parse(
    fs.readFileSync(path.join(process.cwd(), `public/locales/${lang}.json`), 'utf-8')
  );

const keys = (value, prefix = '') =>
  value && typeof value === 'object'
    ? Object.entries(value).flatMap(([key, child]) => keys(child, `${prefix}.${key}`))
    : [prefix];

const emptyKeys = (value, prefix = '') =>
  value && typeof value === 'object'
    ? Object.entries(value).flatMap(([key, child]) => emptyKeys(child, `${prefix}.${key}`))
    : value ? [] : [prefix];

describe('Locale files', () => {
  it('should define the same keys in English and Spanish', () => {
    expect(keys(load('es'))).toEqual(keys(load('en')));
  });

  it.each(['en', 'es'])('should not have empty texts in %s', (lang) => {
    expect(emptyKeys(load(lang))).toEqual([]);
  });
});
