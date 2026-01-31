# Playwright Project Structure Guide

## Overview
This guide explains the recommended structure for your Playwright test automation project for the IT3040 ITPM Assignment 1.

## Basic Project Structure

```
your-project-name/
├── node_modules/              # Dependencies (auto-generated)
├── tests/                     # Test files directory
│   ├── positive-functional/   # Positive functional test cases
│   │   ├── sentence-structures.spec.js
│   │   ├── daily-language.spec.js
│   │   ├── grammatical-forms.spec.js
│   │   ├── input-lengths.spec.js
│   │   └── mixed-content.spec.js
│   ├── negative-functional/   # Negative functional test cases
│   │   ├── incorrect-conversions.spec.js
│   │   └── edge-cases.spec.js
│   └── ui-tests/             # UI-related tests
│       └── ui-behavior.spec.js
├── playwright.config.js       # Playwright configuration
├── package.json              # Project dependencies
├── package-lock.json         # Locked versions (auto-generated)
├── .gitignore               # Git ignore file
└── README.md                # Installation and usage instructions
```

## Detailed File Explanations

### 1. **package.json**
Contains project metadata and dependencies.

```json
{
  "name": "singlish-sinhala-translator-tests",
  "version": "1.0.0",
  "description": "Automated tests for Singlish to Sinhala translator",
  "main": "index.js",
  "scripts": {
    "test": "npx playwright test",
    "test:headed": "npx playwright test --headed",
    "test:ui": "npx playwright test --ui",
    "test:report": "npx playwright show-report"
  },
  "keywords": ["playwright", "testing", "automation"],
  "author": "Your Name",
  "license": "MIT",
  "devDependencies": {
    "@playwright/test": "^1.40.0"
  }
}
```

### 2. **playwright.config.js**
Main configuration file for Playwright.

```javascript
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html'],
    ['list'],
    ['json', { outputFile: 'test-results.json' }]
  ],
  use: {
    baseURL: 'https://www.swifttranslator.com/',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
```

### 3. **Test File Structure (.spec.js)**

Each test file follows this pattern:

```javascript
const { test, expect } = require('@playwright/test');

test.describe('Category Name (e.g., Simple Sentences)', () => {
  
  test.beforeEach(async ({ page }) => {
    // Navigate to the translator page before each test
    await page.goto('https://www.swifttranslator.com/');
  });

  test('Pos_Fun_0001: Convert simple sentence', async ({ page }) => {
    // 1. Locate the Singlish input field
    const singlishInput = page.locator('#singlish-input'); // Use actual selector
    
    // 2. Enter Singlish text
    await singlishInput.fill('mama gedhara yanavaa');
    
    // 3. Wait for real-time conversion (if needed)
    await page.waitForTimeout(1000); // Adjust as needed
    
    // 4. Get the Sinhala output
    const sinhalaOutput = page.locator('#sinhala-output'); // Use actual selector
    const actualOutput = await sinhalaOutput.textContent();
    
    // 5. Define expected output
    const expectedOutput = 'මම ගෙදර යනවා';
    
    // 6. Assert the result
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0002: Convert compound sentence', async ({ page }) => {
    // Similar structure as above
  });
});
```

### 4. **.gitignore**
Specifies files to exclude from Git.

```
node_modules/
test-results/
playwright-report/
playwright/.cache/
.env
*.log
package-lock.json
```

### 5. **README.md**
Installation and execution instructions.

```markdown
# Singlish to Sinhala Translator - Test Automation

## Project Description
This project contains automated tests for the Singlish to Sinhala translator 
using Playwright.

## Prerequisites
- Node.js (version 14 or higher)
- npm (comes with Node.js)

## Installation

1. Clone this repository:
   ```bash
   git clone <your-repo-url>
   cd <your-project-name>
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

## Running Tests

### Run all tests:
```bash
npm test
```

### Run tests in headed mode (see browser):
```bash
npm run test:headed
```

### Run tests with UI mode:
```bash
npm run test:ui
```

### View test report:
```bash
npm run test:report
```

## Test Structure
- `/tests/positive-functional/` - Positive functional test cases
- `/tests/negative-functional/` - Negative functional test cases
- `/tests/ui-tests/` - UI-related test cases

## Test Coverage
- 24+ positive functional scenarios
- 10+ negative functional scenarios
- 1 UI-related scenario
```

## Key Components Explained

### Test Organization
- **test.describe()**: Groups related tests together
- **test.beforeEach()**: Runs before each test (e.g., navigate to page)
- **test()**: Individual test case
- **expect()**: Assertion to verify results

### Page Object Locators
Common ways to locate elements:
```javascript
// By ID
page.locator('#element-id')

// By CSS selector
page.locator('.class-name')

// By text content
page.locator('text=Search')

// By placeholder
page.locator('[placeholder="Enter text"]')

// By role
page.getByRole('button', { name: 'Submit' })
```

### Common Playwright Actions
```javascript
// Fill input
await element.fill('text');

// Click
await element.click();

// Get text content
await element.textContent();

// Wait for element
await page.waitForSelector('#element');

// Wait for timeout
await page.waitForTimeout(1000);

// Take screenshot
await page.screenshot({ path: 'screenshot.png' });
```

## Example Test Organization for Assignment

### Positive Functional Tests (24+)
Organize by categories:
1. **Sentence Structures** (6-8 tests)
   - Simple, compound, complex sentences
   - Interrogative and imperative forms

2. **Daily Language** (4-6 tests)
   - Greetings, requests, responses
   - Polite vs informal phrasing

3. **Grammatical Forms** (6-8 tests)
   - Tense variations
   - Negation patterns
   - Plural/singular forms

4. **Input Variations** (4-6 tests)
   - Different input lengths (S, M, L)
   - Mixed content
   - Punctuation and formatting

### Negative Functional Tests (10+)
Focus on failure scenarios:
1. Incorrect conversions
2. Edge cases
3. Unsupported inputs

### UI Tests (1)
- Real-time output updating
- Clear input functionality
- UI responsiveness

## Tips for Success

1. **Use meaningful test names** that match your Excel test case IDs
2. **Add comments** to explain what each test is verifying
3. **Keep tests independent** - each test should work on its own
4. **Use proper waits** - allow time for real-time conversion
5. **Capture actual outputs** accurately for your Excel file
6. **Handle Unicode properly** - Sinhala characters need proper encoding
7. **Commit regularly** to Git with clear commit messages

## Common Pitfalls to Avoid

1. Don't hardcode selectors - they might change
2. Don't use excessive timeouts - use proper waits
3. Don't skip error handling
4. Don't forget to test on the actual website URL
5. Don't copy test cases from the sample template

## Next Steps

1. Set up your project structure as shown above
2. Install Playwright and dependencies
3. Inspect the translator website to find correct selectors
4. Write your first test and verify it works
5. Expand to cover all required scenarios
6. Document results in the Excel template
7. Create a public Git repository
8. Write comprehensive README.md
9. Test that others can clone and run your tests
