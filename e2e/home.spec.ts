import { expect, test } from "@playwright/test";

test("top page is visible", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "ウマビギナー" })).toBeVisible();
  await expect(page.getByText("3分で馬券の買い方を体験できる！")).toBeVisible();
  await expect(page.getByText("¥10,000", { exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "この体験で学べること" })).toBeVisible();
  await expect(page.getByText("馬券の種類")).toBeVisible();
  await expect(page.getByText("馬の選び方")).toBeVisible();
  await expect(page.getByText("払い戻しの仕組み")).toBeVisible();
  await expect(page.getByRole("button", { name: "今すぐ体験する →" })).toBeVisible();
});

test("navigates from home to the race list", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "今すぐ体験する →" }).click();

  await expect(page.getByRole("heading", { name: "レースを選ぼう" })).toBeVisible();
});
