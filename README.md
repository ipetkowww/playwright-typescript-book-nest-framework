# BookNest Playwright Test Framework

An end-to-end and API test suite for the BookNest bookstore application, built with Playwright and TypeScript.

The Playwright configuration starts the local application at `http://localhost:3003`, runs API tests in the `api-tests` project, and runs UI tests in Chrome and Firefox. Test reports are written to `playwright-report/`; failure screenshots, videos, and traces are stored in `test-results/`.

## Prerequisites

- Node.js 18 or newer
- npm
- Google Chrome for the `chrome` project (or install it with Playwright)
- Firefox for the `firefox` project

## Install

```bash
npm install
```

## Run the tests

The Playwright configuration starts `npm run start:final` automatically. Stop or reuse existing behavior is controlled by `reuseExistingServer`; the server is reused during local runs.

## How to verify it
```bash
npm ci                                                                                  # clean install of dependencies from package-lock.json
npx tsc --noEmit -p .                                                                   # return no errors
npm run test:final                                                                      # run all tests (no need to star the server by hand!)                                                             # run all tests (no need to star the server by hand!)
npm run test:final -- --list                                                            # listing all existed tests
npm run test:final -- --project=chrome                                                  # run all UI tests (tests/ui/) using Chrome browser
npm run test:final -- --project=firefox                                                 # run all UI tests (tests/ui/) using Firefox browser
npm run test:final -- --project=api-tests                                               # run all API tests (tests/api)
npm run test:final -- --workers=4 --repeat-each=3                                       # stability check: repeat each test 3x on 4 workers before release
npm run test:final -- --shard=1/2                                                       # run the first half of the test suite
npm run test:final -- --shard=2/2                                                       # run the second half of the test suite
grep -rnE "waitForTimeout|test\.only|xpath=|//\w+\[" src tests utils --include="*.ts"   # find Playwright anti-patterns: hard waits, leftover test.only, and XPath selectors
git diff --stat main -- ./app                                                           # show a summary of changes in the app folder compared to main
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
├── utils/                       # Shared utilities and optional reporters
├── playwright.config.ts         # Projects, web server, retries, and artifacts
├── package.json                 # npm scripts and dependencies
├── all.txt                      # Recorded full-suite test discovery
└── shards.txt                   # Recorded distributed test discovery
```

Generated folders:

- `playwright-report/`: HTML Playwright report
- `test-results/`: screenshots, videos, traces, and Playwright failure artifacts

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

| Case | Business behavior |
|---|---|
| Successful registration | Create a new user and verify `201`, normalized email, generated ID, customer role, and absence of password |
| Registration name validation | Reject a name shorter than two characters and verify `400` plus the validation message |

Case IDs A1-E1 are embedded in the UI test titles. API tests are currently tagged `@api` and do not have case IDs in their titles.