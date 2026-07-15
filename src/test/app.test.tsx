import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { App } from "@/app/App";
import { races } from "@/data/races";

describe("App routing", () => {
  beforeEach(() => {
    window.history.pushState({}, "", "/");
  });

  afterEach(() => {
    cleanup();
    window.history.pushState({}, "", "/");
  });

  it("shows the home page at /", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: "ウマビギナー" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /今すぐ体験する/ })).toBeInTheDocument();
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

  it("shows race details at /races/:raceId", () => {
    const [firstRace] = races;
    window.history.pushState({}, "", `/races/${firstRace.id}`);

    render(<App />);

    expect(screen.getByRole("heading", { name: firstRace.name })).toBeInTheDocument();
    expect(screen.getByText(firstRace.description)).toBeInTheDocument();
  });

  it("shows the race-not-found message for an unknown raceId", () => {
    window.history.pushState({}, "", "/races/unknown-race");

    render(<App />);

    expect(screen.getByText("レースが見つかりませんでした。")).toBeInTheDocument();
  });

  it("shows a not-found page for an unmatched route", () => {
    window.history.pushState({}, "", "/no-such-page");

    render(<App />);

    expect(screen.getByText("お探しのページが見つかりませんでした。")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "ホームに戻る" })).toBeInTheDocument();
  });
});
