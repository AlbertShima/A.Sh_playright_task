# A.Sh_playright_task

UI test automation with **Playwright + Cucumber (playwright-bdd) + TypeScript**.
Demo app: https://www.saucedemo.com

## Setup

```bash
npm install
npx playwright install chromium
```

## Run

| Command | What it does |
|---|---|
| `npm test` | generate tests from .feature files + run all (headless) |
| `npm run test:headed` | run with the browser visible |
| `npm run test:ui` | Playwright UI mode |
| `npm run test:debug` | step-by-step debugger |
| `npm run test:smoke` | only scenarios tagged `@smoke` |
| `npm run test:tag -- @TASK-002` | only one tag |
| `npm run test:qa` | use `playwright/config/qa.json` |
| `npm run report` | open the Playwright HTML report |

Cucumber report: `cucumber-report/index.html`.

## Structure

```
playwright/
  config/            environment JSON files + config.ts (choose with tst_env=<file name>)
  fixtures/
    fixtures.ts      custom test + Given/When/Then/Before/After
    files/           files for upload steps
  support/
    locators/        selectors, one file per page
    step_definitions/ step implementations (Generic, Login, Inventory, hooks)
    Utils.ts         helpers
  tests/
    workflows/       .feature files
playwright.config.ts
```

## Add a new test

1. Write a `.feature` file in `playwright/tests/workflows/` using steps like `When Step "1.1" : I go to application`.
2. Run `npx bddgen`. Missing steps are printed with a ready-to-paste code snippet.
3. Put selectors in `support/locators/<Page>.ts` and the step code in `support/step_definitions/`.
4. Always import `Given/When/Then` from `playwright/fixtures/fixtures.ts`.

## New environment

Copy `playwright/config/demo.json` to `myenv.json`, change `baseUrl` and `users`, then run:

```bash
npx cross-env tst_env=myenv npm test
```
