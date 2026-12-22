/**
 * Unit Tests for the post-build asset path script
 * Relative asset paths return 404 on nested pages (/portfolio/, /es/...)
 */

import { execFileSync } from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';

const script = path.join(process.cwd(), 'scripts/fix-asset-paths.mjs');

describe('fix-asset-paths script', () => {
  let dir;

  const fix = (html, file = 'index.html') => {
    const target = path.join(dir, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, html);
    execFileSync(process.execPath, [script, dir], { stdio: 'pipe' });
    return fs.readFileSync(target, 'utf-8');
  };

  beforeEach(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), 'asset-paths-'));
  });

  afterEach(() => {
    fs.rmSync(dir, { recursive: true, force: true });
  });

  it('should make relative asset paths root-absolute on nested pages', () => {
    const html = '<script src="assets/js/main.js"></script><link href="assets/img/f.jpg">';

    expect(fix(html, 'es/portfolio/index.html')).toBe(
      '<script src="/assets/js/main.js"></script><link href="/assets/img/f.jpg">'
    );
  });

  it('should drop the underscore prefix from CSS files and keep the path absolute', () => {
    expect(fix('<link href="/assets/css/_slug_-abc.css">')).toBe(
      '<link href="/assets/css/slug_-abc.css">'
    );
  });

  it('should leave absolute and external URLs untouched', () => {
    const html = '<script src="/assets/js/main.js"></script><a href="https://example.com/assets/x">x</a>';

    expect(fix(html)).toBe(html);
  });
});
