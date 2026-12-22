#!/usr/bin/env node

/**
 * Post-build script to fix asset paths in HTML files
 * - Points CSS links at the files renamed by rename-assets.mjs (no leading underscore)
 * - Makes every asset path root-absolute (/assets/...): the site is served from the
 *   domain root, and relative paths return 404 on nested pages such as /es/portfolio/
 *
 * Usage: node scripts/fix-asset-paths.mjs [directory]   (default: docs)
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const targetDir = process.argv[2] || path.join(scriptDir, '..', 'docs');

function fixAssetPaths(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      fixAssetPaths(fullPath);
    } else if (entry.name.endsWith('.html')) {
      const original = fs.readFileSync(fullPath, 'utf-8');
      const fixed = original
        .replace(/(href|src)="assets\//g, '$1="/assets/')
        .replace(/href="\/assets\/css\/_/g, 'href="/assets/css/');

      if (fixed !== original) {
        fs.writeFileSync(fullPath, fixed, 'utf-8');
        console.warn(`  ✓ Fixed asset paths in ${path.relative(targetDir, fullPath)}`);
      }
    }
  }
}

console.warn('🔧 Fixing asset paths in HTML files...');
fixAssetPaths(targetDir);
console.warn('✅ Asset path fixing complete!');
