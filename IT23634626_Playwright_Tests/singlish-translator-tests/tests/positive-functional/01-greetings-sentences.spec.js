const { test, expect } = require('@playwright/test');

test.describe('Positive Functional Tests - Greetings and Sentence Structures', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    // Wait for page to load
    await page.waitForLoadState('networkidle');
  });

  test('Pos_Fun_0001: Simple daily greeting', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('suba udhaeesanak!');
    await page.waitForTimeout(1500);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    const expectedOutput = 'සුබ උදෑසනක්!';
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0002: Compound sentence with and', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('mama kema kanava saha vathura bonava.');
    await page.waitForTimeout(1500);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    const expectedOutput = 'මම කෑම කනවා සහ වතුර බොනවා.';
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0003: Complex sentence with condition', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('vaessa nathiunoth api eliyata yamu.');
    await page.waitForTimeout(1500);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    const expectedOutput = 'වැස්ස නැතිවුණොත් අපි එළියට යමු.';
    expect(actualOutput.trim()).toContain('වැස්ස');
  });

  test('Pos_Fun_0004: Interrogative polite form', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('oyaata kohomadha?');
    await page.waitForTimeout(1500);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    const expectedOutput = 'ඔයාට කොහොමද?';
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0005: Imperative command', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('vahaama meheta enna.');
    await page.waitForTimeout(1500);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    const expectedOutput = 'වහාම මෙහෙට එන්න.';
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0006: Negative sentence form', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('mama eeka karanne naehae.');
    await page.waitForTimeout(1500);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    const expectedOutput = 'මම ඒක කරන්නේ නැහැ.';
    expect(actualOutput.trim()).toBe(expectedOutput);
  });
});
