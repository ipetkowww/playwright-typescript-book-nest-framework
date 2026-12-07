# BookNest Playwright Test Framework

An end-to-end and API test suite for the BookNest bookstore application, built with Playwright and TypeScript.

The Playwright configuration starts the local application at `http://localhost:3003`, runs API tests in the `api-tests` project, and runs UI tests in Chrome and Firefox. Test reports are written to `playwright-report/`; failure screenshots, videos, and traces are stored in `test-results/`.

## Prerequisites

- Node.js 18 or newer
- npm
- Google Chrome for the `chrome` project (or install it with Playwright)
- Firefox for the `firefox` project

## Install
If you would like to do it by hand, otherwise when you run any `npm` command described in **How to verify it** section, everything will be installed automatically

```bash
npm install
```

## Run the tests

The Playwright configuration starts `npm run start:final` automatically. Stop or reuse existing behavior is controlled by `reuseExistingServer`; the server is reused during local runs.

## How to verify it
```bash
# clean install of dependencies from package-lock.json
npm ci

# should return no errors
npx tsc --noEmit -p .

# run all tests (no need to star the server by hand!)
npm run test:final

# list all UI and API tests
npm run test:final -- --list             

# run all UI tests (tests/ui/) using Chrome browser
npm run test:final -- --project=chrome

# run all UI tests (tests/ui/) using Firefox browser
npm run test:final -- --project=firefox

 # run all API tests (tests/api)                                         
npm run test:final -- --project=api-tests

# stability check: repeat each test 3x on 4 workers before release                      
npm run test:final -- --workers=4 --repeat-each=3

# run the first half of the test suite                             
npm run test:final -- --shard=1/2

# run the second half of the test suite
npm run test:final -- --shard=2/2

# find Playwright anti-patterns: hard waits, leftover test.only, and XPath selectors
grep -rnE "waitForTimeout|test\.only|xpath=|//\w+\[" src tests utils --include="*.ts"

# show a summary of changes in the app folder compared to main
git diff --stat main -- ./app
```

### View the report

```bash
npx playwright show-report
```

The HTML report is generated in `playwright-report/`.

## Run the application directly

```bash
npm run start:final
```

Then open `http://localhost:3003`.

## Folder structure

```text
.
├── app/                         # Local BookNest web application
│   ├── public/                  # HTML, CSS, and browser JavaScript
│   └── server.mjs               # Local HTTP/API server
├── src/
│   ├── api/                     # API clients for auth, books, cart, and orders
│   ├── data/                    # Typed response models and test data builders
│   │   └── enums/               # Shared domain enums
│   ├── fixtures/                # UI, API, and merged Playwright fixtures
│   └── ui/
│       ├── components/          # Reusable UI component objects
│       └── page-objects/        # Page Object Model classes
├── tests/
│   ├── api/                     # API specifications
│   └── ui/                      # Browser specifications
├── utils/                       # Shared utilities
├── playwright.config.ts         # Projects, web server, retries, and artifacts
├── package.json                 # npm scripts and dependencies
```

## Test exports: `test` and `testAuth`

Tests import Playwright's exports from [src/fixtures/test-fixtures.ts](src/fixtures/test-fixtures.ts), rather than directly from `@playwright/test`:

```typescript
import {test, expect} from "../../src/fixtures/test-fixtures";
import {testAuth, expect} from "../../src/fixtures/test-fixtures";
```

### `test`

`test` is the shared export for anonymous tests and API tests. It merges the UI and API fixtures, so one test can use:

- Page objects such as `registerPage`, `searchPage`, and `myOrdersPage`
- API clients such as `authApi`, `booksApi`, `cartApi`, and `ordersApi`
- Data/setup fixtures such as `registerData`, `registeredUser`, and `loggedUser`

Use `test` for an anonymous browser flow or for API coverage:

```typescript
test("A1 A new visitor can create an account", async ({registerPage}) => {
    await registerPage.open();
    // Test the anonymous registration flow.
});
```

API tests do not need browser-specific setup:

```typescript
test("registers a new user", async ({authApi}) => {
    const response = await authApi.register(buildRegisterData());
    expect(response.status()).toBe(201);
});
```

### `testAuth`

`testAuth` is an extension of `test` for tests that require an authenticated customer. It reuses the `loggedUser` API fixture to register and log in a unique user during setup, then extends the Playwright `page` fixture:

- It injects `booknest.token` and `booknest.user` into `localStorage`.
- The init script runs before the application initializes.
- It runs on every page load and frame.
- The test starts in a logged-in state without manually performing the login UI flow.

Use `testAuth` for cart, checkout, order, and other customer-only flows:

```typescript
testAuth("C1 A customer can add books to the cart", async ({searchPage}) => {
    await searchPage.open();
    // The page starts with an authenticated customer session.
});
```

The combined test/fixture setup follows this flow:

```text
testAuth
  -> mergeTests(ui-fixtures, api-fixtures)
  -> register and log in through authApi
  -> inject the resulting token and user into localStorage
  -> run the test with authenticated page and shared API/UI fixtures
```

Use `test` when anonymity is part of the scenario or when testing APIs. Use `testAuth` when the scenario is for an already authenticated customer and the authentication UI is not the behavior under test.

## Design decisions

- **Page Object Model:** Browser interactions are encapsulated in `SearchPage`, `CartPage`, `CheckoutPage`, `LoginPage`, `RegisterPage`, `MyOrdersPage`, `OrderPage`, and reusable header/book components.
- **Merged fixtures:** `test-fixtures.ts` combines UI and API fixtures, allowing a test to use page objects and API clients in the same test scope.
- **API-backed setup:** Registration, login, cart setup, and order setup use API fixtures. This keeps setup fast and avoids repeating unrelated UI flows inside tests.
- **Authenticated UI setup:** `testAuth` adds `booknest.token` and `booknest.user` to `localStorage` before the application initializes, so authenticated UI tests start directly in the logged-in state.
- **Data builders:** Faker-backed builders create valid and controlled test data. Typed response models keep API and fixture contracts explicit.
- **Cross-browser separation:** API tests use the `api-tests` project; UI tests use Chrome and Firefox projects. Test code uses Playwright fixtures and does not select browsers internally.
- **Parallel execution:** Playwright is configured with `fullyParallel: true`. CI retries failed tests twice; local runs do not retry.
- **Artifacts:** Screenshots, videos, and traces are captured for failed tests, with traces and videos retained on failure.
- **Server lifecycle:** Playwright starts the local application and waits for `http://localhost:3003` before running tests.

## Covered business cases by ID

| ID     | Category                 | Business case                                                                                        |
|--------|--------------------------|------------------------------------------------------------------------------------------------------|
| **A1** | Accounts and access      | A new visitor can create an account and then log in with it.                                         |
| **A2** | Accounts and access      | Registration rejects invalid input (name, email, password rules), and the user sees why.             |
| **A3** | Accounts and access      | An email address that is already registered cannot be used again.                                    |
| **B1** | Finding books            | Searching by part of a title or an author shows only matching books.                                 |
| **B2** | Finding books            | Filtering by genre shows only books of that genre.                                                   |
| **C1** | Cart                     | A customer can add books to the cart, and the cart badge shows the correct number of items.          |
| **D1** | Checkout and pricing     | A customer can buy books end to end and gets an order confirmation with the right items and total.   |
| **E1** | Orders                   | A placed order appears in "My orders" with its status and total.                                     |

### API-only cases

| Category | Case | Business behavior |
|---|---|---|
| Auth | Successful registration | Create a new user and verify `201`, normalized email, generated ID, customer role, and absence of password |
| Auth | Registration name validation | Reject a name shorter than two characters and verify `400` with `Name must be at least 2 characters` |
| Auth | Duplicate email registration | Reject registration with an existing email and verify `409` with `Email is already registered` |
| Cart | Add to cart without Authorization | Reject the request and verify `401` with `Authentication required` |
| Cart | Add to cart with an invalid token | Reject the request and verify `401` with `Authentication required` |
| Cart | Add items to cart as an authenticated customer | Add two random books with generated quantities and verify `201` plus the exact book, quantity, price, and line-total data |

The cart unauthorized cases are generated from the configured missing-token and invalid-token scenarios. API tests are tagged `@api` and are executed through the `api-tests` Playwright project.

Case IDs A1-E1 are embedded in the UI test titles. API tests do not currently use case IDs in their titles.