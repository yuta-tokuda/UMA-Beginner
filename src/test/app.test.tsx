import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { App } from "@/app/App";
import { races } from "@/data/races";
import { useBetStore } from "@/store/useBetStore";

describe("App routing", () => {
  beforeEach(() => {
    useBetStore.getState().clearBetSelection();
    window.history.pushState({}, "", "/");
  });

  afterEach(() => {
    cleanup();
    useBetStore.getState().clearBetSelection();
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
      expect(screen.getByRole("link", { name: new RegExp(race.name) })).toBeInTheDocument();
    }
  });

  it("shows a race link and highlights for every race on the race list page", () => {
    window.history.pushState({}, "", "/races");

    render(<App />);

    expect(races.length).toBeGreaterThanOrEqual(3);
    for (const race of races) {
      expect(screen.getByRole("link", { name: new RegExp(race.name) })).toBeInTheDocument();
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

    await user.click(screen.getByRole("link", { name: new RegExp(firstRace.name) }));
    await user.click(screen.getByRole("button", { name: "買い方を決める →" }));
    await user.click(screen.getByRole("button", { name: /複勝（ふくしょう）/ }));
    expect(screen.getByRole("button", { name: "次へ：馬を選ぶ →" })).toBeEnabled();

    await user.click(screen.getByRole("link", { name: "レース詳細に戻る" }));
    await user.click(screen.getByRole("link", { name: "レース一覧に戻る" }));
    await user.click(screen.getByRole("link", { name: new RegExp(secondRace.name) }));
    await user.click(screen.getByRole("button", { name: "買い方を決める →" }));

    expect(screen.getByRole("button", { name: "次へ：馬を選ぶ →" })).toBeDisabled();
  });

  it("redirects to bet type page when opening horse select without choosing bet type", () => {
    const [firstRace] = races;
    window.history.pushState({}, "", `/races/${firstRace.id}/bet/horses`);

    render(<App />);

    expect(screen.getByRole("heading", { name: "買い方を選ぼう" })).toBeInTheDocument();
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
