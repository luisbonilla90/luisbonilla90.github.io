import { test, expect } from '@playwright/test';

test.describe('Resume download', () => {
  for (const lang of ['en', 'es']) {
    test(`should download the PDF in the language selected on the site (${lang})`, async ({ page }) => {
      await page.addInitScript((value) => localStorage.setItem('language', value), lang);
      await page.goto('/');
      await expect(page.locator('#language-select')).toHaveValue(lang);

      const downloadPromise = page.waitForEvent('download');
      await page.locator('#download-resume-btn').click();
      const download = await downloadPromise;

      expect(download.suggestedFilename()).toBe(`Luis_Bonilla_Resume_${lang}.pdf`);
      expect(await download.failure()).toBeNull();
    });
  }
});
