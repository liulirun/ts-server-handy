# Playwright

From the repository root, install Chromium inside the dev container:

```bash
npx playwright install --with-deps chromium
```

Run the test:

```bash
npx playwright test --config=playwright/playwright.config.ts
```

The config starts Docker Compose on port 3001 automatically, or reuses an existing server. Use `npx playwright show-report` to view results.
