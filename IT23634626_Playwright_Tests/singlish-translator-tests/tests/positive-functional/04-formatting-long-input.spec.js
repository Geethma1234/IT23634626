const { test, expect } = require('@playwright/test');

test.describe('Positive Functional Tests - Formatting and Long Input', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    await page.waitForLoadState('networkidle');
  });

  test('Pos_Fun_0021: Multiple spaces handling', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('api    kohetadha    yannee?');
    await page.waitForTimeout(1500);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    const expectedOutput = 'අපි කොහෙටද යන්නේ?';
    expect(actualOutput.trim()).toContain('අපි');
  });

  test('Pos_Fun_0022: Line break handling', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('mama enavaa.oyaa koheedha?');
    await page.waitForTimeout(1500);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    expect(actualOutput.trim()).toContain('මම එනවා');
  });

  test('Pos_Fun_0023: Long paragraph input', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    const longInput = 'Ada udhaasana colombo nagaraye thivuna uthsavaya thamaa godak hoda ekak. Meeta pahasu venna hethuwa thamaa godak senaga hitiyath eya godak pilivelakata thibuna ekai. Meeta amatharawa, vividha sanskruthika angayan godak thibuna saha eewa niraekshana karapu okkotama godak sathutu hithuna. Api balaporoththu venava heta dhavasath me wagema hoda ekak wei kiyala.';
    
    await singlishInput.fill(longInput);
    await page.waitForTimeout(2000);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    expect(actualOutput.trim()).toContain('අද උදෑසන');
    expect(actualOutput.length).toBeGreaterThan(100);
  });

  test('Pos_Fun_0024: Mixed English brand names', async ({ page }) => {
    const singlishInput = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first();
    
    await singlishInput.fill('WhatsApp link eka dhenna.');
    await page.waitForTimeout(1500);
    
    const sinhalaOutput = page.locator('.output-field, #sinhala-output, textarea[readonly]').last();
    const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
    
    const expectedOutput = 'WhatsApp link එක දෙන්න.';
    expect(actualOutput.trim()).toBe(expectedOutput);
  });
});
