import { defineConfig, devices } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  reporter: [["list"], ["html", { outputFolder: "../playwright-report", open: "never" }]],
  use: { baseURL: "http://127.0.0.1:3001", trace: "on-first-retry" },
  webServer: {
    // command: "docker compose up --build",
    url: "http://127.0.0.1:3001",
    reuseExistingServer: true,
    timeout: 20_000,
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
