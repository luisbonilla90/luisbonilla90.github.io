#!/usr/bin/env node

/**
 * Prints documents/resume/*.html to PDF in public/resume/
 * The PDFs are public: keep phone numbers out of the HTML sources
 *
 * Usage: npm run build:resume
 */

import { chromium } from '@playwright/test';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const browser = await chromium.launch();

for (const lang of ['en', 'es']) {
  const name = `Luis_Bonilla_Resume_${lang}`;
  const page = await browser.newPage();
  await page.goto(pathToFileURL(path.join(root, 'documents/resume', `${name}.html`)).href);
  await page.pdf({
    path: path.join(root, 'public/resume', `${name}.pdf`),
    preferCSSPageSize: true,
    tagged: true,
  });
  console.warn(`✓ public/resume/${name}.pdf`);
}

await browser.close();
