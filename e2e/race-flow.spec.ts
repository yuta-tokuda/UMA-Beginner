import { expect, test, type Page } from "@playwright/test";
import { races } from "../src/data/races";
import { findWideOdds } from "../src/lib/betSelection";
import { circledNumber } from "../src/lib/circledNumber";

/** 馬カードは「①馬名…」形式なので、馬番記号+馬名で特定する */
const horseNameMatcher = (number: number, name: string) => {
  const prefix = `${circledNumber(number)}${name}`;
  return (accessibleName: string) => accessibleName.includes(prefix);
};

const clickByNameIncludes = async (
  page: Page,
  role: "link" | "button",
  text: string,
) => {
  await page.getByRole(role, { name: (name) => name.includes(text) }).click();
};

const clickHorse = async (page: Page, number: number, name: string) => {
  await page.getByRole("button", { name: horseNameMatcher(number, name) }).click();
};

test("selects a race from the list and views its details", async ({ page }) => {
  const [firstRace] = races;
  const [firstHorse] = firstRace.horses;

  await page.goto("/races");

  await expect(page.getByRole("heading", { name: "レースを選ぼう" })).toBeVisible();
  for (const race of races) {
    await expect(
      page.getByRole("link", { name: (name) => name.includes(race.name) }),
    ).toBeVisible();
  }

  await clickByNameIncludes(page, "link", firstRace.name);

  await expect(page.getByRole("heading", { name: firstRace.name })).toBeVisible();
  await expect(page.getByText("見どころ")).toBeVisible();
  await expect(page.getByRole("button", { name: "複勝" })).toBeVisible();
  await expect(page.getByText("スピード").first()).toBeVisible();

  await page.getByRole("button", { name: "買い方を決める →" }).click();
  await expect(page.getByRole("heading", { name: "買い方を選ぼう" })).toBeVisible();
  await expect(page.getByText("単勝（たんしょう）")).toBeVisible();
  await expect(page.getByText("複勝（ふくしょう）")).toBeVisible();
  await expect(page.getByText("ワイド")).toBeVisible();
  await expect(page.getByRole("button", { name: "次へ：馬を選ぶ →" })).toBeDisabled();

  await page.getByRole("button", { name: /複勝（ふくしょう）/ }).click();
  await page.getByRole("button", { name: "次へ：馬を選ぶ →" }).click();

  await expect(page.getByRole("heading", { name: "複勝：1頭選んでください" })).toBeVisible();
  await expect(page.getByRole("button", { name: "確認する →" })).toBeDisabled();

  await clickHorse(page, firstHorse.number, firstHorse.name);
  await expect(page.getByRole("button", { name: "確認する →" })).toBeEnabled();

  await page.getByRole("button", { name: "確認する →" }).click();
  await expect(page.getByRole("heading", { name: "購入内容の確認" })).toBeVisible();
  await expect(
    page.getByText(`${circledNumber(firstHorse.number)}${firstHorse.name}`),
  ).toBeVisible();

  await page.getByRole("button", { name: "この内容で購入する" }).click();
  await expect(page.getByRole("heading", { name: "当たり！" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "なぜ当たった？" })).toBeVisible();
});

test("selects two horses for wide and shows pair odds", async ({ page }) => {
  const [firstRace] = races;
  const [firstHorse, secondHorse, , fourthHorse] = firstRace.horses;
  const pairOdds = findWideOdds(
    firstRace.wideOdds,
    firstHorse.number,
    secondHorse.number,
  );
  const fourthPairOdds = findWideOdds(
    firstRace.wideOdds,
    firstHorse.number,
    fourthHorse.number,
  );
  expect(pairOdds).toBeDefined();
  expect(fourthPairOdds).toBeDefined();

  await page.goto(`/races/${firstRace.id}/bet/type`);
  await page.getByRole("button", { name: /^ワイド/ }).click();
  await page.getByRole("button", { name: "次へ：馬を選ぶ →" }).click();

  await expect(page.getByRole("heading", { name: "ワイド：2頭選んでください" })).toBeVisible();
  await clickHorse(page, firstHorse.number, firstHorse.name);

  await expect(page.getByText("もう1頭選ぶ")).toBeVisible();
  await expect(page.getByText(`${pairOdds!.toFixed(1)}倍`)).toBeVisible();
  await expect(page.getByText(`${fourthPairOdds!.toFixed(1)}倍`)).toBeVisible();

  await clickHorse(page, secondHorse.number, secondHorse.name);
  await expect(page.getByRole("button", { name: "確認する →" })).toBeEnabled();

  await page.getByRole("button", { name: "確認する →" }).click();
  await expect(page.getByRole("heading", { name: "購入内容の確認" })).toBeVisible();
  await expect(
    page.getByText(
      `${circledNumber(firstHorse.number)}${firstHorse.name}・${circledNumber(secondHorse.number)}${secondHorse.name}`,
    ),
  ).toBeVisible();
});

test("navigates back from the race list to home and from race details to the race list", async ({
  page,
}) => {
  const [firstRace] = races;

  await page.goto("/races");

  await page.getByRole("link", { name: "ホームに戻る" }).click();
  await expect(page.getByRole("heading", { name: "ウマビギナー" })).toBeVisible();

  await page.goto(`/races/${firstRace.id}`);
  await page.getByRole("link", { name: "レース一覧に戻る" }).click();
  await expect(page.getByRole("heading", { name: "レースを選ぼう" })).toBeVisible();
});
