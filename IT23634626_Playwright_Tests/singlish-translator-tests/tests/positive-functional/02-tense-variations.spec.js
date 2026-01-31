const { test, expect } = require('@playwright/test');

test.describe('Positive Functional Tests - Tense Variations', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    await page.waitForLoadState('networkidle');
  });

  test('Pos_Fun_0007: Past tense variation', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('mama iiyee gedhara giyaa.');
    await page.waitForTimeout(1500);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    const expectedOutput = 'මම ඊයේ ගෙදර ගියා.';
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0008: Future tense variation', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('api heta colombo yamu.');
    await page.waitForTimeout(1500);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    const expectedOutput = 'අපි හෙට කොළඹ යමු.';
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0009: Multi-word collocation', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('gihin enna.');
    await page.waitForTimeout(1500);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    const expectedOutput = 'ගිහින් එන්න.';
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0010: Repeated word emphasis', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('hari hari mama karannam.');
    await page.waitForTimeout(1500);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    const expectedOutput = 'හරි හරි මම කරන්නම්.';
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0011: Plural pronoun usage', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('oyaalaa api ekka enavadha?');
    await page.waitForTimeout(1500);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    const expectedOutput = 'ඔයාලා අපි එක්ක එනවද?';
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0012: Singular pronoun usage', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('eyaa thamaa meka kale.');
    await page.waitForTimeout(1500);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    const expectedOutput = 'එයා තමා මේක කළේ.';
    expect(actualOutput.trim()).toBe(expectedOutput);
  });
});
