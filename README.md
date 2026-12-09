# Playwright Scenarios

A hands-on learning repository for JavaScript fundamentals and browser test automation with Playwright and TypeScript. It contains day-based exercises and is best treated as a practice project rather than a production-ready framework.

## What is included

- `Day01` to `Day03`: JavaScript basics, including variables, operators, conditions, loops, strings, arrays, functions, callbacks, and promises.
- `tests/`: Playwright and TypeScript exercises organized by topic and day, including browser setup, fixtures, and network routing/mocking.
- `playwright.config.ts`: shared browser-test configuration, with HTML and Allure reporting.
- `playwright.qa.config.ts` and `playwright.prod.config.ts`: environment-specific configurations.
- `.github/workflows/`: a GitHub Actions workflow for running Playwright tests.

## Getting started

Requirements: Node.js and npm.

```sh
npm ci
npx playwright install chromium
```

Run the tests configured by the default Playwright configuration:

```sh
npm run run-commonfiles
```

The `run-qa` and `run-prod` scripts currently refer to `learntoreadmultipleENV.spec.ts`, which is not present at the repository root. Add that test or update the script paths before relying on those commands. The QA and production configurations read environment files from `utils/`.

## Reports

Playwright HTML reports and Allure results are configured by the project scripts and test configuration. Generated reports should stay out of version control.

## Credentials and environment files

Use local-only environment files or CI secrets for credentials. Do not commit real passwords, access tokens, session data, or personal account information. Review the existing tracked environment and test-data files before sharing or using this repository.