import { expect, test } from "@playwright/test";
test("home navigates to detail1 and count calls the API", async ({ page }) => {
  await page.goto("/");
  // await expect(page.getByRole("heading", { name: "TS Server Handy" })).toBeVisible();
  // const heading = page.getByTestId("header");
  // await expect(heading).toBeVisible();

  await page.getByRole("button", { name: "detail2" }).click();
  await expect(page).toHaveURL(/\/detail1$/);
  await page.getByRole("button", { name: "return" }).click();
  await page.getByRole("button", { name: "count" }).click();
  await expect(page.getByText(/Visits: \d+/)).toBeVisible();
});
