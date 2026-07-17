import { expect, test } from "@playwright/test";

test("selects a race from the list and views its details", async ({ page }) => {
  await page.goto("/races");

  await expect(page.getByRole("heading", { name: "レースを選ぼう" })).toBeVisible();
  await expect(page.getByRole("link", { name: /日本ダービー/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /桜花賞/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /有馬記念/ })).toBeVisible();

  await page.getByRole("link", { name: /日本ダービー/ }).click();

  await expect(page.getByRole("heading", { name: "日本ダービー" })).toBeVisible();
  await expect(page.getByText("見どころ")).toBeVisible();
  await expect(page.getByRole("button", { name: "複勝" })).toBeVisible();
  await expect(page.getByText("スピード").first()).toBeVisible();

  await page.getByRole("button", { name: "買い方を決める →" }).click();
  await expect(page.getByRole("heading", { name: "買い方を選ぼう" })).toBeVisible();
  await expect(page.getByText("単勝（たんしょう）")).toBeVisible();
  await expect(page.getByText("複勝（ふくしょう）")).toBeVisible();
  await expect(page.getByText("ワイド")).toBeVisible();
  await expect(page.getByRole("button", { name: "次へ：馬を選ぶ →" })).toBeDisabled();
});

test("navigates back from the race list to home and from race details to the race list", async ({
  page,
}) => {
  await page.goto("/races");

  await page.getByRole("link", { name: "ホームに戻る" }).click();
  await expect(page.getByRole("heading", { name: "ウマビギナー" })).toBeVisible();

  await page.goto("/races/japan-derby");
  await page.getByRole("link", { name: "レース一覧に戻る" }).click();
  await expect(page.getByRole("heading", { name: "レースを選ぼう" })).toBeVisible();
});
