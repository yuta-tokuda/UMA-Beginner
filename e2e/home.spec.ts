import { expect, test } from "@playwright/test";

test("top page is visible", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "ウマビギナー" })).toBeVisible();
  await expect(page.getByRole("button", { name: "今すぐ体験する →" })).toBeVisible();
});

test("navigates from home to the race list", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "今すぐ体験する →" }).click();

  await expect(page.getByRole("heading", { name: "レースを選ぼう" })).toBeVisible();
});
