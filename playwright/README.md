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

## Run tests without retyping commands

After rebuilding the dev container, Bash shortcuts are available from any directory:

```bash
e2e          # run all tests once
e2e-ui       # open Playwright UI mode; reruns as files change
e2e-report   # open the last HTML report
```

When using `e2e-ui`, open the forwarded port `9323` in the browser. Saving `basic.spec.ts` will be detected by Playwright UI mode.
