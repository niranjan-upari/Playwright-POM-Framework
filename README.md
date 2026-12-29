# Playwright POM Automation Framework

A UI automation testing framework developed using **Playwright with JavaScript**, following the **Page Object Model (POM)** design pattern.

## Project Overview

This project automates end-to-end test scenarios for an e-commerce web application. It demonstrates reusable page objects, custom fixtures, test organization, and automated UI validation.

## Technology Stack

- Playwright
- JavaScript
- Node.js
- Page Object Model (POM)
- Playwright Test Runner
- HTML Test Reporting

## Project Structure

```text
Playwright-POM-Framework/
│
├── fixtures/
│   └── pageFixtures.js
│
├── pages/
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
│
├── test-data/
│   └── testData.js
│
├── tests/
│   ├── login.spec.js
│   ├── inventory.spec.js
│   ├── cart.spec.js
│   └── checkout.spec.js
│
├── .gitignore
├── package.json
├── package-lock.json
└── playwright.config.js
```

## Key Features

- Page Object Model architecture for maintainable test automation.
- Reusable page objects and custom fixtures.
- Organized test suites for login, inventory, cart, and checkout.
- Data-driven test inputs.
- UI validation using Playwright locators and assertions.
- Configurable browser test execution.
- HTML test reporting.

## Test Scenarios

- User login validation.
- Product inventory validation.
- Product sorting and selection.
- Add-to-cart functionality.
- Cart validation.
- Checkout workflow.
- Order completion validation.

## Installation and Setup

Clone the repository:

```bash
git clone https://github.com/niranjan-upari/Playwright-POM-Framework.git
```

Navigate to the project:

```bash
cd Playwright-POM-Framework
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Execute Tests

Run all tests:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run a specific test file:

```bash
npx playwright test tests/checkout.spec.js --headed
```

Generate and view the HTML report:

```bash
npx playwright show-report
```

## Author

**Niranjan Upari**

QA Automation Engineer | Playwright | JavaScript | API Testing | SQL

GitHub: https://github.com/niranjan-upari

## Test Execution Report

The automation suite was executed successfully
using Playwright with Chromium.

![Playwright Test Report](docs/images/test-report.png)