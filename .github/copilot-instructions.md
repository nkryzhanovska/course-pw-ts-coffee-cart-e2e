# Repository Instructions

## Technology and layout

- This is a TypeScript Playwright test project using `@playwright/test` 1.66.
- Tests live under `tests/` and are grouped by exercise/application
- `playwright.config.ts` defines one Playwright project for each test directory and sets the matching `baseURL`. Run commands should generally specify `--project` when targeting a single exercise.
- all project config are in `playwright.config.ts` file.
- The HTML reporter is used. Playwright writes `playwright-report/` and `test-results/`; both are generated directories ignored by git.

## Test patterns

- Every spec imports `test` and `expect` from `@playwright/test`.
- Specs use `test.describe()` and commonly use `test.beforeEach()` with `page.goto(`${baseURL}/`)` or `page.goto(`${baseURL}/...`)`.
- Page setup is normally performed directly in each test; no page-object or fixture abstraction is currently established.
- Many fixtures are module-level constants in the spec file, such as coffee names/prices and QA Dojo user credentials. `data/user-data.json` exists but is ignored by git and is not currently imported by the specs.
- Locators. Prefer, in this order:
  - getByRole, getByLabel
  - getByTestId
  - CSS, only when the options above do not work
  - Store locators in named const variables when they are used in a test, as in variables-practice.
  - Do not use XPath, except in xpath-practice, where it is the point of the exercise.
  - Do not locate elements by long or merged page text such as 'Payment details×We will send'.

## Assertions and waiting
Use web-first assertions: await expect(locator).toBeVisible(), toHaveText, toHaveValue.
Do not use page.waitForTimeout() or other fixed delays.
Every test must assert the outcome, not only perform actions.


## Conventions for changes

- Match the target project in `playwright.config.ts` when adding a spec: place it in a configured `testDir` and add or update the project there if the suite needs a new base URL or test-ID attribute.
- Keep base URLs out of individual tests except by deriving paths from Playwright's `baseURL` fixture.
- Preserve test independence: the configured suite is fully parallel, and tests should not depend on state left by another test.
- Environment variables are loaded from `.env` by `dotenv` in `playwright.config.ts`; `.env` is ignored and should not be committed.

## Code style
Match the indentation of the file being edited.
Use const unless the value is reassigned.
When asked for a change, do not refactor unrelated tests.