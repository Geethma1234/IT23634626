# Singlish to Sinhala Translator - Automated Test Suite

## Project Information
- **Student ID**: IT23634626
- **Course**: IT3040 - ITPM
- **Assignment**: Assignment 1 - Semester 1
- **System Under Test**: https://www.swifttranslator.com/

## Overview
This project contains automated tests for the Singlish to Sinhala translator using Playwright. The test suite includes:
- 24 Positive Functional Test Cases
- 10 Negative Functional Test Cases
- 1 UI Test Case

## Prerequisites
Before running the tests, ensure you have the following installed:
- **Node.js** (version 14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** (optional, for cloning the repository)

## Installation

### Step 1: Clone or Download the Repository
```bash
# If using Git
git clone <your-repository-url>
cd singlish-translator-tests

# Or download and extract the ZIP file, then navigate to the folder
cd singlish-translator-tests
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Install Playwright Browsers
```bash
npx playwright install chromium
```

## Running Tests

### Run All Tests
```bash
npm test
```

### Run Tests in Headed Mode (See Browser)
```bash
npm run test:headed
```

### Run Tests with UI Mode (Interactive)
```bash
npm run test:ui
```

### Run Specific Test Categories

**Positive Functional Tests Only:**
```bash
npm run test:positive
```

**Negative Functional Tests Only:**
```bash
npm run test:negative
```

**UI Tests Only:**
```bash
npm run test:ui-tests
```

### View Test Report
After running tests, view the HTML report:
```bash
npm run test:report
```

## Project Structure
```
singlish-translator-tests/
├── tests/
│   ├── positive-functional/
│   │   ├── 01-greetings-sentences.spec.js    # Tests 1-6
│   │   ├── 02-tense-variations.spec.js       # Tests 7-12
│   │   ├── 03-mixed-content.spec.js          # Tests 13-20
│   │   └── 04-formatting-long-input.spec.js  # Tests 21-24
│   ├── negative-functional/
│   │   └── negative-tests.spec.js            # Tests 1-10 (Negative)
│   └── ui-tests/
│       └── ui-functionality.spec.js          # UI Test
├── playwright.config.js                       # Playwright configuration
├── package.json                               # Project dependencies
└── README.md                                  # This file
```

## Test Coverage

### Positive Functional Tests (24 tests)

#### Category 1: Greetings and Sentence Structures (6 tests)
- `Pos_Fun_0001`: Simple daily greeting
- `Pos_Fun_0002`: Compound sentence with 'and'
- `Pos_Fun_0003`: Complex sentence with condition
- `Pos_Fun_0004`: Interrogative polite form
- `Pos_Fun_0005`: Imperative command
- `Pos_Fun_0006`: Negative sentence form

#### Category 2: Tense Variations (6 tests)
- `Pos_Fun_0007`: Past tense variation
- `Pos_Fun_0008`: Future tense variation
- `Pos_Fun_0009`: Multi-word collocation
- `Pos_Fun_0010`: Repeated word emphasis
- `Pos_Fun_0011`: Plural pronoun usage
- `Pos_Fun_0012`: Singular pronoun usage

#### Category 3: Mixed Content and Special Cases (8 tests)
- `Pos_Fun_0013`: Mixed English (Tech)
- `Pos_Fun_0014`: Names and Places
- `Pos_Fun_0015`: Abbreviations and Units
- `Pos_Fun_0016`: Currency and Time
- `Pos_Fun_0017`: Dates and Punctuation
- `Pos_Fun_0018`: Polite request form
- `Pos_Fun_0019`: Informal slang usage
- `Pos_Fun_0020`: Segmented word variation

#### Category 4: Formatting and Long Input (4 tests)
- `Pos_Fun_0021`: Multiple spaces handling
- `Pos_Fun_0022`: Line break handling
- `Pos_Fun_0023`: Long paragraph input
- `Pos_Fun_0024`: Mixed English brand names

### Negative Functional Tests (10 tests)
- `Neg_Fun_0001`: Joined words stress test
- `Neg_Fun_0002`: Highly complex Sinhala grammar
- `Neg_Fun_0003`: Uncommon abbreviations
- `Neg_Fun_0004`: Incorrect Singlish phonetics
- `Neg_Fun_0005`: English sentence in middle
- `Neg_Fun_0006`: Excessive line breaks
- `Neg_Fun_0007`: Typo in common word
- `Neg_Fun_0008`: Mixing numeric and text
- `Neg_Fun_0009`: Slang not in database
- `Neg_Fun_0010`: Rare technical term

### UI Tests (1 test)
- `Pos_UI_0001`: Copy to clipboard functionality

## Test Execution Details

### Test Flow
1. Navigate to https://www.swifttranslator.com/
2. Wait for page to load completely
3. Enter Singlish text in the input field
4. Wait for automatic real-time conversion (1.5-2 seconds)
5. Capture the Sinhala output
6. Verify against expected output

### Locator Strategy
Tests use multiple fallback locators to ensure robustness:
- Textarea with placeholder containing "Singlish" or "Type"
- Elements with IDs: `#singlish-input`, `#sinhala-output`
- Elements with classes: `.input-field`, `.output-field`

### Timeouts and Waits
- Page load timeout: 30 seconds
- Action timeout: 10 seconds
- Translation wait: 1.5-2 seconds (for real-time conversion)

## Important Notes

### Element Selectors
The test uses flexible selectors to adapt to the website's structure. If tests fail due to selector issues:
1. Inspect the website to find the correct element selectors
2. Update the locators in the test files accordingly

### Expected vs Actual Output
- The test cases validate Sinhala Unicode output
- Some tests use exact match (`toBe`)
- Others use partial match (`toContain`) for flexibility

### Test Independence
Each test is independent and:
- Starts with a fresh page load
- Does not depend on other tests
- Can be run individually

## Troubleshooting

### Tests Failing Due to Timeout
If tests timeout, the website might be slow. Try:
```bash
# Increase timeout in playwright.config.js
timeout: 60000  # Change from 30000 to 60000
```

### Browser Not Opening
```bash
# Reinstall browsers
npx playwright install --force chromium
```

### Selector Not Found Errors
1. Open the website manually
2. Inspect the input/output elements
3. Update selectors in test files

### Network Issues
Ensure you have a stable internet connection as tests interact with a live website.

## Excel Test Cases
The detailed test case documentation is available in the Excel file: `ITPMit23634626.xlsx`

## Reporting Issues
If you encounter any issues:
1. Check the HTML report: `npm run test:report`
2. Review screenshots in `test-results/` folder
3. Check console output for error messages

## Additional Commands

### Debug a Specific Test
```bash
npx playwright test --debug tests/positive-functional/01-greetings-sentences.spec.js
```

### Run Tests and Keep Browser Open
```bash
npx playwright test --headed --debug
```

### Generate Test Code (Codegen)
```bash
npx playwright codegen https://www.swifttranslator.com/
```

## License
This project is created for educational purposes as part of IT3040 - ITPM coursework.

## Author
Student ID: IT23634626  
Year 3 - BSc (Hons) in Information Technology

---
**Last Updated**: January 2026
