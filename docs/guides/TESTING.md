# Testing CampusFind

Use Node.js 24. Run the following from the repository root. The root tests import the compiled backend and exercise dates, cursor precision and pagination boundaries.

```sh
npm ci --prefix backend
npm --prefix backend run lint
npm --prefix backend test
npm --prefix backend run test:e2e
npm --prefix backend run build
node --test tests/report-query.test.mjs
```

For database coverage create a disposable PostgreSQL database named campusfind_test. Put its DATABASE_URL in backend/.env.test.local, then run `npm --prefix backend run test:integration`. This rebuilds the API, migrates the test database and checks account transactions, report visibility, images and private messages. The runner requires a database name ending in _test.

For browser tests start from the repository root with port 3030 free and the default API URL http://localhost:3001.

```sh
cd frontend
npm ci
npm run lint
npm run build
npx playwright install chromium
```

Set `$env:PLAYWRIGHT_CHANNEL = "chromium"` in PowerShell or `export PLAYWRIGHT_CHANNEL=chromium` in a POSIX shell. Run `npm run test:e2e`. Playwright starts the built site and tests desktop and mobile layouts. The live two-account scenario is opt-in and requires LIVE_API_URL pointing to a separate local test API. Leave it unset for mocked runs.

[CI workflow](../../.github/workflows/ci.yml) runs on pull requests and main pushes. Check both jobs for the submitted commit on GitHub Actions.
