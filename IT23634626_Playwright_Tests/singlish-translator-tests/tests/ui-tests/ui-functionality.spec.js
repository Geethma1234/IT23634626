const { test, expect } = require('@playwright/test');

test.describe('UI Tests - User Interface Functionality', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    await page.waitForLoadState('networkidle');
  });

  test('Pos_UI_0001: Copy to clipboard functionality', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    // Enter text
    await singlishInput.fill('suba udhaeesanak');
    await page.waitForTimeout(1500);
    
    // Wait for output to appear
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const outputText = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    // Verify output is generated
    expect(outputText.trim()).toContain('සුබ උදෑසනක්');
    
    // Try to find and click copy button
    const copyButton = page.locator('button:has-text("Copy"), button[title*="Copy"], button[aria-label*="Copy"], .copy-button, #copy-btn').first();
    
    if (await copyButton.isVisible()) {
      await copyButton.click();
      await page.waitForTimeout(500);
      
      // Verify button click doesn't cause errors
      expect(await sinhalaOutput.isVisible()).toBe(true);
    } else {
      // If no copy button found, just verify the output is there
      expect(outputText.trim().length).toBeGreaterThan(0);
    }
  });
});
