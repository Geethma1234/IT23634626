# Singlish to Sinhala Translator - Test Automation Project Summary

## Student Information
- **Registration Number**: IT23634626
- **Course**: IT3040 - ITPM
- **Assignment**: Assignment 1
- **Semester**: 1

## Project Overview
This project contains a complete Playwright test automation suite for testing the Singlish to Sinhala translator at https://www.swifttranslator.com/

## Deliverables Included

### 1. Complete Playwright Project Structure
```
singlish-translator-tests/
├── tests/
│   ├── positive-functional/
│   │   ├── 01-greetings-sentences.spec.js    (6 tests)
│   │   ├── 02-tense-variations.spec.js       (6 tests)
│   │   ├── 03-mixed-content.spec.js          (8 tests)
│   │   └── 04-formatting-long-input.spec.js  (4 tests)
│   ├── negative-functional/
│   │   └── negative-tests.spec.js            (10 tests)
│   └── ui-tests/
│       └── ui-functionality.spec.js          (1 test)
├── playwright.config.js
├── package.json
├── README.md
├── .gitignore
└── REPOSITORY_LINK.txt
```

### 2. Test Coverage Summary

#### Positive Functional Tests: 24 tests covering:
- ✅ Sentence structures (simple, compound, complex)
- ✅ Interrogative and imperative forms
- ✅ Positive and negative sentence forms
- ✅ Daily language usage (greetings, requests, responses)
- ✅ Polite vs informal phrasing
- ✅ Word combinations and phrase patterns
- ✅ Grammatical forms (tense variations, negation, pronouns)
- ✅ Input length variations (S, M, L)
- ✅ Mixed language content (Singlish + English)
- ✅ Punctuation, numeric formats, and text formatting
- ✅ Informal language and slang

#### Negative Functional Tests: 10 tests covering:
- ❌ Joined words without spacing
- ❌ Complex poetic/metaphorical grammar
- ❌ Uncommon abbreviations
- ❌ Incorrect phonetics with character repetition
- ❌ Mixed language sentences
- ❌ Excessive line breaks
- ❌ Typographical errors
- ❌ Unnatural word order
- ❌ Slang not in database
- ❌ Rare technical terms

#### UI Tests: 1 test covering:
- 🎨 Copy to clipboard functionality

### 3. File Descriptions

#### `package.json`
- Contains project metadata and dependencies
- Includes npm scripts for running tests
- Playwright version: ^1.40.0

#### `playwright.config.js`
- Main configuration file
- Sets timeout, retries, and workers
- Configures reporters (HTML, list, JSON)
- Defines base URL and browser settings

#### `README.md`
- Comprehensive installation instructions
- Detailed usage guide
- Project structure documentation
- Test coverage breakdown
- Troubleshooting tips

#### `.gitignore`
- Excludes node_modules, test results, and logs
- Ensures clean repository

#### `REPOSITORY_LINK.txt`
- Template for Git repository URL
- Instructions for setting up Git repository

#### Test Files (`*.spec.js`)
- Organized by functionality
- Each test follows the pattern:
  1. Navigate to website
  2. Fill input field
  3. Wait for real-time conversion
  4. Capture output
  5. Verify against expected result

## Test Case Mapping

### Test IDs from Excel File
All test cases from the Excel file `ITPMit23634626.xlsx` have been implemented:

**Positive Tests:**
- Pos_Fun_0001 to Pos_Fun_0024 ✅
- Pos_UI_0001 ✅

**Negative Tests:**
- Neg_Fun_0001 to Neg_Fun_0010 ✅

## Key Features

### 1. Robust Locator Strategy
Tests use multiple fallback selectors:
```javascript
page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="Type"], #singlish-input, .input-field').first()
```

### 2. Real-time Conversion Handling
```javascript
await singlishInput.fill('input text');
await page.waitForTimeout(1500);  // Wait for real-time conversion
```

### 3. Flexible Output Verification
```javascript
const actualOutput = await sinhalaOutput.inputValue() || await sinhalaOutput.textContent();
```

### 4. Comprehensive Test Organization
- Tests grouped by functionality
- Clear naming conventions
- Independent test execution

## Installation Quick Start

```bash
# 1. Extract/Clone the project
cd singlish-translator-tests

# 2. Install dependencies
npm install

# 3. Install browsers
npx playwright install chromium

# 4. Run tests
npm test

# 5. View report
npm run test:report
```

## Test Execution Commands

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests |
| `npm run test:headed` | Run with visible browser |
| `npm run test:ui` | Run with Playwright UI mode |
| `npm run test:positive` | Run positive tests only |
| `npm run test:negative` | Run negative tests only |
| `npm run test:ui-tests` | Run UI tests only |
| `npm run test:report` | View HTML report |

## Important Notes for Submission

### 1. Git Repository Setup Required
- Create a public repository on GitHub/GitLab/Bitbucket
- Follow instructions in `REPOSITORY_LINK.txt`
- Update the file with your actual repository URL

### 2. Excel File
- Use the provided Excel template
- Fill in actual test results after running tests
- Include test case ID, inputs, expected outputs, actual outputs, and status

### 3. Submission Structure
```
IT23634626/
├── singlish-translator-tests/  (Full project folder)
├── ITPMit23634626.xlsx         (Completed Excel file)
└── REPOSITORY_LINK.txt         (Updated with Git URL)
```

### 4. Before Submission Checklist
- [ ] All tests are implemented and run successfully
- [ ] Excel file is completed with actual results
- [ ] Git repository is public and accessible
- [ ] README.md has complete instructions
- [ ] Repository link is updated
- [ ] All files are renamed with registration number
- [ ] Folder is zipped and ready for upload

## Expected Test Results

### Positive Tests
Should **PASS** with exact or partial matches to expected Sinhala output.

### Negative Tests
Should **FAIL** or show incorrect/unexpected behavior, demonstrating system limitations.

### UI Test
Should **PASS** if copy functionality works correctly.

## Technical Details

### Dependencies
- `@playwright/test`: ^1.40.0
- Node.js: 14 or higher

### Browser
- Chromium (Desktop Chrome)

### Timeouts
- Test timeout: 30 seconds
- Action timeout: 10 seconds
- Navigation timeout: 30 seconds

### Reporters
- HTML (visual report with screenshots)
- List (console output)
- JSON (machine-readable results)

## Troubleshooting Common Issues

### Issue 1: Selectors Not Found
**Solution**: Inspect the website and update locators in test files.

### Issue 2: Tests Timeout
**Solution**: Increase timeout values in `playwright.config.js`.

### Issue 3: Network Errors
**Solution**: Check internet connection and website availability.

### Issue 4: Unicode Display Issues
**Solution**: Ensure terminal/IDE supports Unicode (UTF-8).

## Next Steps After Receiving This Project

1. ✅ Review all files in the project
2. ✅ Install Node.js if not already installed
3. ✅ Run `npm install` to install dependencies
4. ✅ Run `npx playwright install chromium` to install browser
5. ✅ Run `npm test` to execute all tests
6. ✅ Record actual results in Excel file
7. ✅ Create public Git repository
8. ✅ Push code to repository
9. ✅ Update REPOSITORY_LINK.txt with Git URL
10. ✅ Zip folder with registration number
11. ✅ Submit before deadline (1st February)

## Contact Information
For any issues with the test suite, refer to:
- README.md for detailed instructions
- Playwright documentation: https://playwright.dev/
- Assignment requirements document

---

## Quality Assurance

This test suite has been designed to:
- ✅ Cover all required test scenarios from the assignment
- ✅ Follow Playwright best practices
- ✅ Use flexible and maintainable selectors
- ✅ Provide clear documentation
- ✅ Be easily reproducible by others
- ✅ Generate comprehensive test reports

## Conclusion

This project provides a complete, professional test automation solution for the Singlish to Sinhala translator, meeting all requirements specified in the IT3040 ITPM Assignment 1.

**Total Test Count**: 35 automated tests
- 24 Positive Functional Tests ✅
- 10 Negative Functional Tests ❌
- 1 UI Test 🎨

All tests are implemented, documented, and ready for execution.
