# Auth Automation Project

A comprehensive test automation suite for authentication functionality using Playwright with TypeScript. This project includes end-to-end tests and API tests for user registration and login workflows.

## 📋 Project Overview

This automation framework tests registration and login features, including:
- User registration with valid and invalid data
- Duplicate email validation
- Password mismatch detection
- Empty field validation
- Email format validation
- Navigation between login and registration pages
- Successful registration workflows

## 🛠️ Tech Stack

- **Playwright**: E2E testing framework
- **TypeScript**: Type-safe test scripting
- **Page Object Model (POM)**: Maintainable test architecture
- **API Testing**: Direct backend validation via API helpers

## 📁 Project Structure

```
authAutomatizationProject/
├── api/
│   └── registrationApi.ts          # API helpers for registration endpoints
├── data/
│   ├── login.ts                    # Login test data
│   └── registration.ts             # Registration test data
├── pageobject/
│   ├── BasePage.ts                 # Base page class with common methods
│   ├── POManager.ts                # Page Object Manager
│   └── auth/
│       ├── LoginPage.ts            # Login page object
│       └── RegistrationPage.ts     # Registration page object
├── tests/
│   └── registration/
│       ├── duplicateEmail.spec.ts           # Duplicate email validation tests
│       ├── emptyFields.spec.ts              # Empty field validation tests
│       ├── invalidEmailFormat.spec.ts       # Invalid email format tests
│       ├── mismatchedPasswords.spec.ts      # Password mismatch tests
│       ├── navigationToLogin.spec.ts        # Navigation tests
│       ├── navigationToRegistration.spec.ts # Navigation tests
│       └── successfulRegistration.spec.ts   # Successful registration tests
├── playwright.config.ts            # Playwright configuration
└── package.json                    # Project dependencies
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone or download the project:
```bash
cd authAutomatizationProject
```

2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npx playwright install
```

## 🧪 Running Tests

### Run all tests
```bash
npx playwright test
```

### Run specific test file
```bash
npx playwright test tests/registration/successfulRegistration.spec.ts
```

### Run tests in headed mode (with browser UI)
```bash
npx playwright test --headed
```

### Run tests with UI mode (interactive debugging)
```bash
npx playwright test --ui
```

### Run tests in debug mode
```bash
npx playwright test --debug
```

## 📊 Test Reports

After running tests, view the HTML report:
```bash
npx playwright show-report
```

Test results and traces are available in:
- `playwright-report/` - HTML test report
- `test-results/` - Test result artifacts


## 🏗️ Architecture

### Page Object Model (POM)
- **BasePage**: Contains common methods and locators for all pages
- **POManager**: Manages page object instances
- **LoginPage**: Encapsulates login page elements and actions
- **RegistrationPage**: Encapsulates registration page elements and actions

### API Helpers
- **APIHelpers**: Provides methods for direct API calls to backend endpoints
- Used for API-level test setup and validation

### Test Data
- Centralized test data in `data/` folder
- Easy maintenance and reusability across tests

## ⚙️ Configuration

Playwright configuration is defined in `playwright.config.ts`:
- Browser types: Chromium, Firefox, WebKit
- Base URL and timeout settings
- Reporter configuration
- Retry and test timeout settings

## 🔧 Troubleshooting

### Tests not finding elements?
- Check selectors in page objects
- Run in headed mode to see what's happening: `npx playwright test --headed`
- Use debug mode: `npx playwright test --debug`

### Import path errors?
- Ensure relative paths are correct (use `../../` to go up directories)
- Check the actual file locations match the imports


## 📚 Additional Resources

- [Playwright Documentation](https://playwright.dev)
- [Page Object Model Best Practices](https://playwright.dev/docs/pom)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

## 👨‍💻 Contributing

When adding new tests:
1. Follow the existing Page Object Model pattern
2. Use centralized test data
3. Add meaningful test descriptions
4. Include proper assertions
5. Update this README with new test cases

---

**Last Updated**: February 2026
