import { expect, test } from "@playwright/test";

test("top page is visible", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "ウマビギナー" })).toBeVisible();
  await expect(page.getByText("フロントエンド初期環境のセットアップが完了しています。")).toBeVisible();
});
