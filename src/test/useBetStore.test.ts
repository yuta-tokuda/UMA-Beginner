import { beforeEach, describe, expect, it } from "vitest";
import { races } from "@/data/races";
import { INITIAL_VIRTUAL_BALANCE } from "@/lib/betResult";
import { useBetStore } from "@/store/useBetStore";

describe("useBetStore", () => {
  beforeEach(() => {
    localStorage.removeItem("uma-beginner-bet");
    useBetStore.getState().resetSession();
  });

  it("replaces the selection when maxCount is 1", () => {
    const { toggleHorseNumber } = useBetStore.getState();

    toggleHorseNumber(1, 1);
    expect(useBetStore.getState().selectedHorseNumbers).toEqual([1]);

    toggleHorseNumber(2, 1);
    expect(useBetStore.getState().selectedHorseNumbers).toEqual([2]);
  });

  it("toggles off an already selected horse", () => {
    const { toggleHorseNumber } = useBetStore.getState();

    toggleHorseNumber(1, 2);
    toggleHorseNumber(1, 2);

    expect(useBetStore.getState().selectedHorseNumbers).toEqual([]);
  });

  it("ignores additional selections once maxCount is reached", () => {
    const { toggleHorseNumber } = useBetStore.getState();

    toggleHorseNumber(1, 2);
    toggleHorseNumber(2, 2);
    toggleHorseNumber(3, 2);

    expect(useBetStore.getState().selectedHorseNumbers).toEqual([1, 2]);
  });

  it("clears bet type and horses when switching races", () => {
    const store = useBetStore.getState();
    store.setSelectedRaceId("race-a");
    store.setSelectedBetType("wide");
    store.toggleHorseNumber(1, 2);

    store.setSelectedRaceId("race-b");

    expect(useBetStore.getState()).toMatchObject({
      selectedRaceId: "race-b",
      selectedBetType: null,
      selectedHorseNumbers: [],
    });
  });

  it("clears horses when switching bet type", () => {
    const store = useBetStore.getState();
    store.setSelectedRaceId("race-a");
    store.setSelectedBetType("fukusho");
    store.toggleHorseNumber(1, 1);

    store.setSelectedBetType("wide");

    expect(useBetStore.getState().selectedHorseNumbers).toEqual([]);
    expect(useBetStore.getState().selectedBetType).toBe("wide");
  });

  it("replaces horse numbers via setSelectedHorseNumbers", () => {
    useBetStore.getState().setSelectedHorseNumbers([3, 1]);
    expect(useBetStore.getState().selectedHorseNumbers).toEqual([3, 1]);
  });

  it("dedupes and caps setSelectedHorseNumbers by the current bet type", () => {
    const store = useBetStore.getState();
    store.setSelectedRaceId("race-a");
    store.setSelectedBetType("wide");
    store.setSelectedHorseNumbers([1, 1, 2, 3]);

    expect(useBetStore.getState().selectedHorseNumbers).toEqual([1, 2]);
  });

  it("places a bet, updates balance, and records history", () => {
    const [race] = races;
    const store = useBetStore.getState();
    store.setSelectedRaceId(race.id);
    store.setSelectedBetType("fukusho");
    store.setSelectedHorseNumbers([1]);

    const outcome = store.placeBet(race);
    expect(outcome).toEqual({ ok: true });

    const next = useBetStore.getState();
    expect(next.result?.won).toBe(true);
    expect(next.virtualBalance).toBe(
      INITIAL_VIRTUAL_BALANCE - next.betAmount + (next.result?.payout ?? 0),
    );
    expect(next.history).toHaveLength(1);
    expect(next.history[0]?.raceId).toBe(race.id);
  });

  it("rejects purchase when balance is insufficient", () => {
    const [race] = races;
    useBetStore.setState({ virtualBalance: 50 });
    const store = useBetStore.getState();
    store.setSelectedRaceId(race.id);
    store.setSelectedBetType("tansho");
    store.setSelectedHorseNumbers([1]);

    expect(store.placeBet(race)).toEqual({ ok: false, reason: "insufficient" });
    expect(useBetStore.getState().result).toBeNull();
  });
});
