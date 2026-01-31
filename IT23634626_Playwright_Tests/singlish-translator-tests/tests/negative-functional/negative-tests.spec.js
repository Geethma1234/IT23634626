const { test, expect } = require('@playwright/test');

test.describe('Negative Functional Tests - Error Cases', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    await page.waitForLoadState('networkidle');
  });

  test('Neg_Fun_0001: Joined words stress test', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('mamagedharayanavaa');
    await page.waitForTimeout(1500);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    // Expected to fail - joined words without proper spacing
    const incorrectOutput = 'මමගෙදරයනවා';
    expect(actualOutput.trim()).toBe(incorrectOutput);
  });

  test('Neg_Fun_0002: Highly complex Sinhala grammar', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('rathriyae nimeshayakin muwawee giya sanda mandala nava udhaasane pibhidhei.');
    await page.waitForTimeout(2000);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    // Expected to fail - poetic/metaphorical content loses meaning
    expect(actualOutput.trim()).toContain('රාත්‍රියේ');
  });

  test('Neg_Fun_0003: Uncommon abbreviations', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('TBA kiyanne mokakdha?');
    await page.waitForTimeout(1500);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    // Expected to fail - abbreviation not properly handled
    expect(actualOutput.trim()).toContain('TBA');
  });

  test('Neg_Fun_0004: Incorrect Singlish phonetics', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('maaamaaa geeedharaaa');
    await page.waitForTimeout(1500);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    // Expected to fail - excessive character repetition
    const incorrectOutput = 'මම ගෙදර';
    expect(actualOutput.trim()).toBe(incorrectOutput);
  });

  test('Neg_Fun_0005: English sentence in middle', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('mama kema kava. I am full.');
    await page.waitForTimeout(1500);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    // Expected to fail - mixed language not properly separated
    expect(actualOutput.trim()).toContain('I am full');
  });

  test('Neg_Fun_0006: Excessive line breaks', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('m\na\nm\na\n');
    await page.waitForTimeout(1500);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    // Expected to fail - fragmented input
    expect(actualOutput.trim().length).toBeLessThan(10);
  });

  test('Neg_Fun_0007: Typo in common word', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('gedara yanavaa');
    await page.waitForTimeout(1500);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    // Expected to fail - typo causes incorrect output
    const incorrectOutput = 'ගදර යනවා';
    expect(actualOutput.trim()).toContain('ගදර');
  });

  test('Neg_Fun_0008: Mixing numeric and text', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('1veni thamaa api.');
    await page.waitForTimeout(1500);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    // Expected to fail - unnatural word order
    const incorrectOutput = '1වෙනි තමා අපි.';
    expect(actualOutput.trim()).toBe(incorrectOutput);
  });

  test('Neg_Fun_0009: Slang not in database', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('adoo patta ne.');
    await page.waitForTimeout(1500);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    // Expected to fail - slang loses tone/context
    const incorrectOutput = 'අඩෝ පට්ට නේ.';
    expect(actualOutput.trim()).toBe(incorrectOutput);
  });

  test('Neg_Fun_0010: Rare technical term', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('GPU overclocking karanna.');
    await page.waitForTimeout(1500);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    // Expected to fail - technical terms not properly handled
    expect(actualOutput.trim()).toContain('GPU overclocking');
  });
});
