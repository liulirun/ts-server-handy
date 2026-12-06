# Playwright

From the repository root, install Chromium inside the dev container:

```bash
npx playwright install --with-deps chromium
```

Run the test:

```bash
npx playwright test --config=playwright/playwright.config.ts
```

The config starts Docker Compose on port 3001 automatically, or reuses an existing server. Each run creates an HTML report in `playwright-report/`.

View the report with:

```bash
npx playwright show-report playwright-report
```

You can also use `npm run test:e2e` and `npm run test:e2e:report`.
