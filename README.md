# QA Automation Test Task: Playwright + TypeScript

| Part | Where |
|---|---|
| 1. Automation framework (UI: saucedemo, API: jsonplaceholder) | `src/`, `tests/` |
| 2. Postman collection + environment | `postman/` |
| 3. SQL queries | `sql/queries.sql` |

## Install and run

Requires Node.js 20 or 22 (LTS).

```bash
npm install
npx playwright install chromium

npx playwright test                         # full suite (setup + ui + api)
npm run test:ui                             # UI only
npm run test:api                            # API only
npm run test:smoke                          # tests tagged @smoke
npx playwright test tests/api/posts.spec.ts # one file
npx playwright test -g "users/1"            # one test, by title
npx playwright test --ui                    # interactive UI mode
```

Configuration comes from environment variables. Defaults are in `.env.example`.
To override them, copy it to `.env` (git-ignored) or set real env vars (e.g. CI secrets), which take priority.

## Report

```bash
npx playwright show-report      # opens playwright-report/index.html
```

In CI (GitHub Actions, `.github/workflows/playwright.yml`) the HTML report is uploaded as the `playwright-report` artifact.

Postman: import both files from `postman/`, select the "JSONPlaceholder" environment and run the collection,
or from the command line: `npm run postman` (uses newman).

## Structure

```
src/
  config/env.ts        base URLs, credentials, tax rate from env vars (+ path of the saved login state)
  pages/               page objects: all selectors live here
  api/                 typed API clients (BaseClient -> UsersClient, PostsClient), models, JSON schemas, ajv validator
  fixtures/index.ts    custom test: wires page objects and API clients into tests, picks the logged-in user
  data/factories.ts    test data builders (customer, post)
  utils/money.ts       price parsing, money in integer cents
tests/
  setup/auth.setup.ts  "setup" project: logs in once per user, saves storageState to .auth/
  ui/                  "ui" project (depends on setup)
  api/                 "api" project (no browser)
```

## Design decisions

- **Layers:** tests only describe behaviour. Selectors are in page objects, HTTP is in typed clients, and wiring is in fixtures. A UI change or API change is fixed in one place.
- **Authentication:** a `setup` project logs in once per user and saves `storageState`. UI tests open the inventory page already logged in. A `sauceUser` fixture option (`test.use({ sauceUser: "problem" })`) chooses which saved session a test uses.
- **Isolation:** every test gets its own browser context and its own data, and tests do not share state, so `fullyParallel` is on. The expected totals are computed from the prices the test reads in the catalogue, in integer cents, so there are no hardcoded prices and no float rounding errors.
- **problem_user (known defect):** the same test runs with `test.fail()` and a `known-defect` annotation. The report shows it as an expected failure, so it doesn't hide other regressions and the suite stays green. If the bug is fixed, the test "unexpectedly passes" and turns red, which forces someone to remove the marker. I didn't use `test.skip`, because a skipped test runs nothing and would never tell us the bug was fixed (or got worse).
- **Non-persisting POST:** jsonplaceholder returns `201` and a new id (101), but it stores nothing, so `GET /posts/101` returns `404`. The test checks the create contract in full (status, schema, payload echoed back). For the read-back step it asserts the observed `404`, with an annotation and a comment showing the real assertion (`200` + same fields). A separate test proves the read path works on an existing post. Asserting `200` on the read-back would only test our assumptions, not the service.
- **Contract:** responses are validated against a JSON Schema with ajv, and all errors are reported at once. Extra fields are allowed (tolerant reader), so adding a field is not a breaking change, but removing or retyping one is.
- **Deliberately skipped:** cross-browser projects (Chromium is enough to show the design), a cart pre-filled through `localStorage`, and data-driven login tests. Saucedemo's tax rate isn't shown anywhere, so it is configuration (`SAUCE_TAX_RATE`).
- **At 500 tests and 5 engineers:** split the fixtures per domain and combine them with `mergeTests`. Add a lint rule that forbids `page.locator` in `tests/`. Generate API types and schemas from an OpenAPI spec. Run sharded in CI with a merged blob report. Track known defects with real ticket ids in annotations. Add per-environment config files and code owners per area.

## Assumptions

- Saucedemo charges 8% tax on the item total, rounded to cents (this matches the values the app displays).
- "Two items" means the first two products in the default catalogue order. Which items doesn't matter for the totals check.
- The saucedemo credentials are public demo values, so committing them in `.env.example` is acceptable. In a real project they would come only from CI secrets.
- For problem_user, the expected behaviour is the same as for standard_user, so any deviation counts as the known defect.
- Postman: the user in request 1 is picked at random (and logged), because every jsonplaceholder user has posts. `missingPostId` is `999999`, well above the 100 posts that exist.
- SQL: "United Package" is matched by `ShipperName`, not by its id. The order value is `Quantity × Products.Price` (the database has no historical price per line).

## Not finished / next steps

- None of the required parts is missing. Optional items not done are listed under "Deliberately skipped" above.
