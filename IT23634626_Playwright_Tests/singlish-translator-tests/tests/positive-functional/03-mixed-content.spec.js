const { test, expect } = require('@playwright/test');

test.describe('Positive Functional Tests - Mixed Content and Special Cases', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    await page.waitForLoadState('networkidle');
  });

  test('Pos_Fun_0013: Mixed English (Tech)', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('mata email eka dhenna.');
    await page.waitForTimeout(1500);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    const expectedOutput = 'මට email එක දෙන්න.';
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0014: Names and Places', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('kandy yanna bus eka ko?');
    await page.waitForTimeout(1500);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    const expectedOutput = 'මහනුවර යන්න බස් එක කෝ?';
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0015: Abbreviations and Units', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('meka 5 kg barayi.');
    await page.waitForTimeout(1500);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    const expectedOutput = 'මේක 5 kg බරයි.';
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0016: Currency and Time', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('Rs. 500 naya dhenna.');
    await page.waitForTimeout(1500);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    const expectedOutput = 'රු. 500 ණය දෙන්න.';
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0017: Dates and Punctuation', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('2025/12/25 thamaa date eka.');
    await page.waitForTimeout(1500);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    const expectedOutput = '2025/12/25 තමා date එක.';
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0018: Polite request form', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('karuNaakaralaa poddak innadha?');
    await page.waitForTimeout(1500);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    const expectedOutput = 'කරුණාකරලා පොඩ්ඩක් ඉන්නද?';
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0019: Informal slang usage', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('ela machan supiri!');
    await page.waitForTimeout(1500);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    const expectedOutput = 'එල මචන් සුපිරි!';
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0020: Segmented word variation', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('mama gedhara yanavaa.');
    await page.waitForTimeout(1500);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    const expectedOutput = 'මම ගෙදර යනවා.';
    expect(actualOutput.trim()).toBe(expectedOutput);
  });
});
