---
name: test-reviewer
description: Review locators in Playwright tests against the locator priority order and replace fragile CSS and XPath locators. Use when asked to review, check, audit, fix or refactor locators or selectors in *.spec.ts files or page objects.
---

# Playwright locator review

## Priority order
Use the first option that identifies the element clearly and uniquely.

1. `getByRole` with `name`: buttons, links, headings, textboxes, checkboxes, rows
2. `getByLabel`: form fields
3. `getByPlaceholder`: fields without a label
4. `getByText`: non-interactive elements
5. `getByAltText`: images
6. `getByTitle`: elements with a `title` attribute
7. `getByTestId`: when nothing user-facing works
8. CSS with `page.locator()`: last resort, short and based on stable attributes
9. XPath: only when CSS cannot express it

## Steps
1. Find the scope. Review the files the user named; if none, ask.
2. Read `playwright.config.ts` and note each project's `testIdAttribute` and `baseURL`. `getByTestId` matches `data-testid` unless the project sets another attribute.
3. List every locator: `getBy*`, `locator()`, `filter()`, and selector strings built in variables.
4. Rate each one:
   - **Bad**: XPath; CSS that depends on classes, DOM structure or position; long or merged text; `nth()`, `first()` or `last()` used only to silence a strict mode error.
   - **Improve**: works, but a higher priority option exists (for example `[data-test="x"]` instead of `getByTestId('x')`).
   - **OK**: the highest option available.
5. Propose replacements. Base every role, name, label or test id on evidence: the live page, an ARIA snapshot, a trace, the page HTML, or a locator already used in a passing test on the same page. If there is none, mark it **needs checking** and do not guess.
6. Report before editing (format below). Edit only when the user asks.
7. After editing, run `npx playwright test --project=<project>` and report the result. If a test fails, do not add `nth()` or delays to make it pass.

## Rules
- Change locators only. Keep test logic, assertions and test data as they are.
- A replacement must match the same element. Check that it matches exactly one, unless the test expects a list.
- Use `exact: true` when a name is part of another name (`Espresso`, `Espresso Macchiato`).
- Narrow with chaining or `filter()` rather than by position.
- `tests/xpath-practice` uses XPath on purpose. Check that its XPath is correct and stable, but convert it only if the user asks.
- Locators that only click to confirm a page loaded should become `await expect(...).toBeVisible()`. Point this out and ask first, because it changes the test.

## Report format

| File:line | Current locator | Rating | Replacement | Verified by |

Then give the counts of Bad, Improve and OK, and list anything that needs checking.

## Examples from this project

| Current | Replacement | Condition |
|---|---|---|
| `page.locator('[data-test="checkout"]')` | `page.getByTestId('checkout')` | project sets `testIdAttribute: 'data-test'` |
| `page.locator('[href="/cart"]')` | `page.getByRole('link', { name: 'Cart page' })` | |
| `page.locator('[id=email]')` | `page.getByRole('textbox', { name: 'Email' })` | |
| `page.locator('[id=submit-payment]')` | `page.getByRole('button', { name: 'Submit' })` | |
| `page.locator('//span[@data-testid="interactions-selected-count"]')` | `page.getByTestId('interactions-selected-count')` | only if asked, in `xpath-practice` |
