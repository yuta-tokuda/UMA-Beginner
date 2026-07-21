import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { App } from "@/app/App";
import { races } from "@/data/races";
import { findWideOdds } from "@/lib/betSelection";
import { circledNumber } from "@/lib/circledNumber";
import { useBetStore } from "@/store/useBetStore";

const nameIncludes = (text: string) => (accessibleName: string) =>
  accessibleName.includes(text);

describe("App routing", () => {
  beforeEach(() => {
    localStorage.removeItem("uma-beginner-bet");
    useBetStore.getState().resetSession();
    window.history.pushState({}, "", "/");
  });

  afterEach(() => {
    cleanup();
    localStorage.removeItem("uma-beginner-bet");
    useBetStore.getState().resetSession();
    window.history.pushState({}, "", "/");
  });

  it("shows the home page at /", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: "ウマビギナー" })).toBeInTheDocument();
    expect(screen.getByText("3分で馬券の買い方を体験できる！")).toBeInTheDocument();
    expect(screen.getByText(/実際のお金は一切使いません/)).toBeInTheDocument();
    expect(screen.getByText("¥10,000")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /今すぐ体験する/ })).toBeInTheDocument();
  });

  it("shows the three things a user can learn on the home page", () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: "この体験で学べること" })).toBeInTheDocument();
    expect(screen.getByText("馬券の種類")).toBeInTheDocument();
    expect(screen.getByText("馬の選び方")).toBeInTheDocument();
    expect(screen.getByText("払い戻しの仕組み")).toBeInTheDocument();
  });

  it("navigates from home to the race list", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /今すぐ体験する/ }));

    expect(screen.getByRole("heading", { name: "レースを選ぼう" })).toBeInTheDocument();
    for (const race of races) {
      expect(screen.getByRole("link", { name: nameIncludes(race.name) })).toBeInTheDocument();
    }
  });

  it("shows a race link and highlights for every race on the race list page", () => {
    window.history.pushState({}, "", "/races");

    render(<App />);

    expect(races.length).toBeGreaterThanOrEqual(3);
    for (const race of races) {
      expect(screen.getByRole("link", { name: nameIncludes(race.name) })).toBeInTheDocument();
      expect(screen.getByText(race.highlights)).toBeInTheDocument();
    }
  });

  it("navigates from the race list back to home via the back link", async () => {
    const user = userEvent.setup();
    window.history.pushState({}, "", "/races");

    render(<App />);

    await user.click(screen.getByRole("link", { name: "ホームに戻る" }));

    expect(screen.getByRole("heading", { name: "ウマビギナー" })).toBeInTheDocument();
  });

  it("shows race details at /races/:raceId", () => {
    const [firstRace] = races;
    window.history.pushState({}, "", `/races/${firstRace.id}`);

    render(<App />);

    expect(screen.getByRole("heading", { name: firstRace.name })).toBeInTheDocument();
    expect(screen.getByText(firstRace.description)).toBeInTheDocument();
    expect(screen.getByText(firstRace.highlights)).toBeInTheDocument();
  });

  it("shows fukusho odds and simple stats for each horse on the race detail page", () => {
    const [firstRace] = races;
    window.history.pushState({}, "", `/races/${firstRace.id}`);

    render(<App />);

    expect(screen.getByRole("button", { name: "複勝" })).toBeInTheDocument();
    for (const horse of firstRace.horses) {
      expect(screen.getByText(horse.fukushoOdds.toFixed(1))).toBeInTheDocument();
    }
    expect(screen.getAllByText("スピード").length).toBe(firstRace.horses.length);
    expect(screen.getAllByText("スタミナ").length).toBe(firstRace.horses.length);
    expect(screen.getAllByText("パワー").length).toBe(firstRace.horses.length);
  });

  it("navigates from race details to bet type selection", async () => {
    const user = userEvent.setup();
    const [firstRace] = races;
    window.history.pushState({}, "", `/races/${firstRace.id}`);

    render(<App />);

    await user.click(screen.getByRole("button", { name: "買い方を決める →" }));

    expect(screen.getByRole("heading", { name: "買い方を選ぼう" })).toBeInTheDocument();
    expect(screen.getByText("単勝（たんしょう）")).toBeInTheDocument();
    expect(screen.getByText("複勝（ふくしょう）")).toBeInTheDocument();
    expect(screen.getByText("ワイド")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "次へ：馬を選ぶ →" })).toBeDisabled();
  });

  it("enables next button after selecting a bet type", async () => {
    const user = userEvent.setup();
    const [firstRace] = races;
    window.history.pushState({}, "", `/races/${firstRace.id}/bet/type`);

    render(<App />);

    await user.click(screen.getByRole("button", { name: /複勝（ふくしょう）/ }));

    expect(screen.getByRole("button", { name: "次へ：馬を選ぶ →" })).toBeEnabled();
  });

  it("resets selected bet type when moving to another race", async () => {
    const user = userEvent.setup();
    const [firstRace, secondRace] = races;
    expect(secondRace).toBeDefined();

    window.history.pushState({}, "", "/races");
    render(<App />);

    await user.click(screen.getByRole("link", { name: nameIncludes(firstRace.name) }));
    await user.click(screen.getByRole("button", { name: "買い方を決める →" }));
    await user.click(screen.getByRole("button", { name: /複勝（ふくしょう）/ }));
    expect(screen.getByRole("button", { name: "次へ：馬を選ぶ →" })).toBeEnabled();

    await user.click(screen.getByRole("link", { name: "レース詳細に戻る" }));
    await user.click(screen.getByRole("link", { name: "レース一覧に戻る" }));
    await user.click(screen.getByRole("link", { name: nameIncludes(secondRace.name) }));
    await user.click(screen.getByRole("button", { name: "買い方を決める →" }));

    expect(screen.getByRole("button", { name: "次へ：馬を選ぶ →" })).toBeDisabled();
  });

  it("redirects to bet type page when opening horse select without choosing bet type", () => {
    const [firstRace] = races;
    window.history.pushState({}, "", `/races/${firstRace.id}/bet/horses`);

    render(<App />);

    expect(screen.getByRole("heading", { name: "買い方を選ぼう" })).toBeInTheDocument();
  });

  it("redirects to bet type page when opening result without choosing bet type", () => {
    const [firstRace] = races;
    window.history.pushState({}, "", `/races/${firstRace.id}/bet/result`);

    render(<App />);

    expect(screen.getByRole("heading", { name: "買い方を選ぼう" })).toBeInTheDocument();
  });

  it("redirects to horse select when opening result without enough horses", () => {
    const [firstRace] = races;
    useBetStore.getState().setSelectedRaceId(firstRace.id);
    useBetStore.getState().setSelectedBetType("wide");
    window.history.pushState({}, "", `/races/${firstRace.id}/bet/result`);

    render(<App />);

    expect(
      screen.getByRole("heading", { name: "ワイド：2頭選んでください" }),
    ).toBeInTheDocument();
  });

  it("redirects to horse select when result selection has invalid horse numbers", async () => {
    const [firstRace] = races;
    useBetStore.getState().setSelectedRaceId(firstRace.id);
    useBetStore.getState().setSelectedBetType("fukusho");
    useBetStore.setState({ selectedHorseNumbers: [999] });
    window.history.pushState({}, "", `/races/${firstRace.id}/bet/result`);

    render(<App />);

    expect(
      await screen.findByRole("heading", { name: "複勝：1頭選んでください" }),
    ).toBeInTheDocument();
    expect(useBetStore.getState().selectedHorseNumbers).toEqual([]);
  });

  it("sanitizes invalid wide selection so horses stay selectable", async () => {
    const [firstRace] = races;
    const [firstHorse] = firstRace.horses;
    useBetStore.getState().setSelectedRaceId(firstRace.id);
    useBetStore.getState().setSelectedBetType("wide");
    useBetStore.setState({ selectedHorseNumbers: [999, 998] });
    window.history.pushState({}, "", `/races/${firstRace.id}/bet/horses`);

    const user = userEvent.setup();
    render(<App />);

    expect(
      await screen.findByRole("heading", { name: "ワイド：2頭選んでください" }),
    ).toBeInTheDocument();

    // 無効値が残っていても初回描画から実在馬は選択可能
    const firstHorseButton = screen.getByRole("button", {
      name: nameIncludes(firstHorse.name),
    });
    expect(firstHorseButton).toBeEnabled();

    expect(useBetStore.getState().selectedHorseNumbers).toEqual([]);

    await user.click(firstHorseButton);
    expect(useBetStore.getState().selectedHorseNumbers).toEqual([firstHorse.number]);
  });

  it("redirects to horse select when result selection has duplicate horse numbers", async () => {
    const [firstRace] = races;
    const [firstHorse] = firstRace.horses;
    useBetStore.getState().setSelectedRaceId(firstRace.id);
    useBetStore.getState().setSelectedBetType("wide");
    useBetStore.setState({
      selectedHorseNumbers: [firstHorse.number, firstHorse.number],
    });
    window.history.pushState({}, "", `/races/${firstRace.id}/bet/result`);

    render(<App />);

    expect(
      await screen.findByRole("heading", { name: "ワイド：2頭選んでください" }),
    ).toBeInTheDocument();
    // 重複は sanitize で1頭に正規化される
    expect(useBetStore.getState().selectedHorseNumbers).toEqual([firstHorse.number]);
  });

  it("navigates to horse select and enables confirm after selecting required horses", async () => {
    const user = userEvent.setup();
    const [firstRace] = races;
    const [firstHorse] = firstRace.horses;
    window.history.pushState({}, "", `/races/${firstRace.id}/bet/type`);

    render(<App />);

    await user.click(screen.getByRole("button", { name: /複勝（ふくしょう）/ }));
    await user.click(screen.getByRole("button", { name: "次へ：馬を選ぶ →" }));

    expect(
      screen.getByRole("heading", { name: "複勝：1頭選んでください" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "確認する →" })).toBeDisabled();

    await user.click(
      screen.getByRole("button", { name: nameIncludes(firstHorse.name) }),
    );

    expect(screen.getByRole("button", { name: "確認する →" })).toBeEnabled();
    await user.click(screen.getByRole("button", { name: "確認する →" }));

    expect(
      screen.getByRole("heading", { name: "購入内容の確認" }),
    ).toBeInTheDocument();
    expect(screen.getByText("複勝")).toBeInTheDocument();
    expect(
      screen.getByText(`${circledNumber(firstHorse.number)}${firstHorse.name}`),
    ).toBeInTheDocument();
  });

  it("syncs sanitized selection to the store before opening the result page", async () => {
    const user = userEvent.setup();
    const [firstRace] = races;
    const [firstHorse, secondHorse] = firstRace.horses;

    useBetStore.getState().setSelectedRaceId(firstRace.id);
    useBetStore.getState().setSelectedBetType("wide");
    // 有効な2頭の後ろに無効値を混ぜ、確認前同期がないと結果画面で弾かれる状態を作る
    useBetStore.setState({
      selectedHorseNumbers: [firstHorse.number, secondHorse.number, 999],
    });
    window.history.pushState({}, "", `/races/${firstRace.id}/bet/horses`);

    render(<App />);

    expect(
      await screen.findByRole("button", { name: "確認する →" }),
    ).toBeEnabled();
    await user.click(screen.getByRole("button", { name: "確認する →" }));

    expect(
      screen.getByRole("heading", { name: "購入内容の確認" }),
    ).toBeInTheDocument();
    expect(useBetStore.getState().selectedHorseNumbers).toEqual([
      firstHorse.number,
      secondHorse.number,
    ]);
    expect(
      screen.getByText(
        `${circledNumber(firstHorse.number)}${firstHorse.name}・${circledNumber(secondHorse.number)}${secondHorse.name}`,
      ),
    ).toBeInTheDocument();
  });

  it("purchases a ticket and shows the win result for fukusho favorite", async () => {
    const user = userEvent.setup();
    const [firstRace] = races;
    const [firstHorse] = firstRace.horses;
    const payout = firstRace.results[0]!.payouts.fukusho.find(
      (entry) => entry.horseNumbers[0] === firstHorse.number,
    )!.payout;

    window.history.pushState({}, "", `/races/${firstRace.id}/bet/type`);
    render(<App />);

    await user.click(screen.getByRole("button", { name: /複勝（ふくしょう）/ }));
    await user.click(screen.getByRole("button", { name: "次へ：馬を選ぶ →" }));
    await user.click(
      screen.getByRole("button", { name: nameIncludes(firstHorse.name) }),
    );
    await user.click(screen.getByRole("button", { name: "確認する →" }));
    await user.click(screen.getByRole("button", { name: "この内容で購入する" }));

    expect(screen.getByRole("heading", { name: "当たり！" })).toBeInTheDocument();
    expect(screen.getByText(`¥${payout.toLocaleString()}`)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "なぜ当たった？" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "ひとことアドバイス" })).toBeInTheDocument();
    expect(useBetStore.getState().virtualBalance).toBe(10000 - 100 + payout);
  });

  it("navigates to horse select when choosing the same bet type again", async () => {
    const user = userEvent.setup();
    const [firstRace] = races;
    const [firstHorse] = firstRace.horses;
    window.history.pushState({}, "", `/races/${firstRace.id}/bet/type`);
    render(<App />);

    await user.click(screen.getByRole("button", { name: /複勝（ふくしょう）/ }));
    await user.click(screen.getByRole("button", { name: "次へ：馬を選ぶ →" }));
    await user.click(
      screen.getByRole("button", { name: nameIncludes(firstHorse.name) }),
    );
    await user.click(screen.getByRole("button", { name: "確認する →" }));
    await user.click(screen.getByRole("button", { name: "この内容で購入する" }));
    await user.click(screen.getByRole("button", { name: "もう一度同じ買い方" }));

    expect(
      await screen.findByRole("heading", { name: "複勝：1頭選んでください" }),
    ).toBeInTheDocument();
  });

  it("navigates to bet type when choosing another bet type", async () => {
    const user = userEvent.setup();
    const [firstRace] = races;
    const [firstHorse] = firstRace.horses;
    window.history.pushState({}, "", `/races/${firstRace.id}/bet/type`);
    render(<App />);

    await user.click(screen.getByRole("button", { name: /複勝（ふくしょう）/ }));
    await user.click(screen.getByRole("button", { name: "次へ：馬を選ぶ →" }));
    await user.click(
      screen.getByRole("button", { name: nameIncludes(firstHorse.name) }),
    );
    await user.click(screen.getByRole("button", { name: "確認する →" }));
    await user.click(screen.getByRole("button", { name: "この内容で購入する" }));
    await user.click(screen.getByRole("button", { name: "別の買い方で再挑戦" }));

    expect(
      await screen.findByRole("heading", { name: "買い方を選ぼう" }),
    ).toBeInTheDocument();
  });

  it("navigates to race list when choosing another race", async () => {
    const user = userEvent.setup();
    const [firstRace] = races;
    const [firstHorse] = firstRace.horses;
    window.history.pushState({}, "", `/races/${firstRace.id}/bet/type`);
    render(<App />);

    await user.click(screen.getByRole("button", { name: /複勝（ふくしょう）/ }));
    await user.click(screen.getByRole("button", { name: "次へ：馬を選ぶ →" }));
    await user.click(
      screen.getByRole("button", { name: nameIncludes(firstHorse.name) }),
    );
    await user.click(screen.getByRole("button", { name: "確認する →" }));
    await user.click(screen.getByRole("button", { name: "この内容で購入する" }));
    await user.click(screen.getByRole("button", { name: "別のレースへ" }));

    expect(
      await screen.findByRole("heading", { name: "レースを選ぼう" }),
    ).toBeInTheDocument();
  });

  it("supports tansho selection through to the confirmation page", async () => {
    const user = userEvent.setup();
    const [firstRace] = races;
    const [firstHorse] = firstRace.horses;
    window.history.pushState({}, "", `/races/${firstRace.id}/bet/type`);

    render(<App />);

    await user.click(screen.getByRole("button", { name: /単勝（たんしょう）/ }));
    await user.click(screen.getByRole("button", { name: "次へ：馬を選ぶ →" }));

    expect(
      screen.getByRole("heading", { name: "単勝：1頭選んでください" }),
    ).toBeInTheDocument();
    expect(screen.getByText(`${firstHorse.tanshoOdds.toFixed(1)}倍`)).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: nameIncludes(firstHorse.name) }),
    );
    await user.click(screen.getByRole("button", { name: "確認する →" }));

    expect(
      screen.getByRole("heading", { name: "購入内容の確認" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(`${circledNumber(firstHorse.number)}${firstHorse.name}`),
    ).toBeInTheDocument();
  });

  it("shows wide odds for the pair after selecting the first horse", async () => {
    const user = userEvent.setup();
    const [firstRace] = races;
    const [firstHorse, secondHorse, , fourthHorse] = firstRace.horses;
    expect(fourthHorse).toBeDefined();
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

    window.history.pushState({}, "", `/races/${firstRace.id}/bet/type`);
    render(<App />);

    await user.click(screen.getByRole("button", { name: /^ワイド/ }));
    await user.click(screen.getByRole("button", { name: "次へ：馬を選ぶ →" }));

    await user.click(
      screen.getByRole("button", { name: nameIncludes(firstHorse.name) }),
    );

    expect(screen.getByText("もう1頭選ぶ")).toBeInTheDocument();
    expect(screen.getByText(`${pairOdds!.toFixed(1)}倍`)).toBeInTheDocument();
    expect(screen.getByText(`${fourthPairOdds!.toFixed(1)}倍`)).toBeInTheDocument();
  });

  it("requires two horses for wide before enabling confirm", async () => {
    const user = userEvent.setup();
    const [firstRace] = races;
    const [firstHorse, secondHorse] = firstRace.horses;
    window.history.pushState({}, "", `/races/${firstRace.id}/bet/type`);

    render(<App />);

    await user.click(screen.getByRole("button", { name: /^ワイド/ }));
    await user.click(screen.getByRole("button", { name: "次へ：馬を選ぶ →" }));

    expect(
      screen.getByRole("heading", { name: "ワイド：2頭選んでください" }),
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: nameIncludes(firstHorse.name) }),
    );
    expect(screen.getByRole("button", { name: "確認する →" })).toBeDisabled();

    await user.click(
      screen.getByRole("button", { name: nameIncludes(secondHorse.name) }),
    );
    expect(screen.getByRole("button", { name: "確認する →" })).toBeEnabled();

    const [, , thirdHorse] = firstRace.horses;
    expect(thirdHorse).toBeDefined();
    expect(
      screen.getByRole("button", { name: nameIncludes(thirdHorse.name) }),
    ).toBeDisabled();
    expect(
      screen.getByText(/別の馬を選ぶには、先に選択を外してください/),
    ).toBeInTheDocument();
    expect(screen.queryAllByText("もう1頭選ぶ")).toHaveLength(0);
    expect(screen.getAllByText("選択解除で変更可").length).toBeGreaterThan(0);
  });

  it("navigates from race details back to the race list via the back link", async () => {
    const user = userEvent.setup();
    const [firstRace] = races;
    window.history.pushState({}, "", `/races/${firstRace.id}`);

    render(<App />);

    await user.click(screen.getByRole("link", { name: "レース一覧に戻る" }));

    expect(screen.getByRole("heading", { name: "レースを選ぼう" })).toBeInTheDocument();
  });

  it("opens the term tooltip via a keyboard-accessible button on the race list page", async () => {
    const user = userEvent.setup();
    window.history.pushState({}, "", "/races");

    render(<App />);

    const trigger = screen.getByRole("button", { name: /馬場（ばば）/ });
    await user.click(trigger);

    expect(
      screen.getByText(/レースを行うコースの種類です/),
    ).toBeInTheDocument();
  });

  it("shows the race-not-found message for an unknown raceId", () => {
    window.history.pushState({}, "", "/races/unknown-race");

    render(<App />);

    expect(screen.getByText("レースが見つかりませんでした。")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "レース一覧に戻る" })).toBeInTheDocument();
  });

  it("shows a not-found page for an unmatched route", () => {
    window.history.pushState({}, "", "/no-such-page");

    render(<App />);

    expect(screen.getByText("お探しのページが見つかりませんでした。")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "ホームに戻る" })).toBeInTheDocument();
  });
});
