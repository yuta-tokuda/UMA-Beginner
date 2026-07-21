import { describe, expect, it } from "vitest";
import {
  dedupeHorseNumbers,
  findWideOdds,
  getHorseOddsLabel,
  isValidHorseSelection,
  sanitizeHorseSelection,
} from "@/lib/betSelection";
import { circledNumber } from "@/lib/circledNumber";

describe("isValidHorseSelection", () => {
  const raceHorseNumbers = new Set([1, 2, 3]);

  it("accepts the exact required unique numbers from the race", () => {
    expect(isValidHorseSelection([2, 1], 2, raceHorseNumbers)).toBe(true);
  });

  it("rejects duplicate numbers even when length matches", () => {
    expect(isValidHorseSelection([1, 1], 2, raceHorseNumbers)).toBe(false);
  });

  it("rejects numbers outside the race", () => {
    expect(isValidHorseSelection([1, 99], 2, raceHorseNumbers)).toBe(false);
  });

  it("rejects wrong count", () => {
    expect(isValidHorseSelection([1], 2, raceHorseNumbers)).toBe(false);
  });
});

describe("sanitizeHorseSelection", () => {
  const raceHorseNumbers = new Set([1, 2, 3]);

  it("drops numbers outside the race and duplicates while preserving order", () => {
    expect(sanitizeHorseSelection([999, 2, 2, 1, 998], raceHorseNumbers)).toEqual([
      2, 1,
    ]);
  });

  it("returns an empty list when every number is invalid", () => {
    expect(sanitizeHorseSelection([999, 998], raceHorseNumbers)).toEqual([]);
  });

  it("truncates to maxCount after filtering", () => {
    expect(sanitizeHorseSelection([1, 2, 3], raceHorseNumbers, 2)).toEqual([1, 2]);
  });
});

describe("dedupeHorseNumbers", () => {
  it("removes duplicates while preserving order", () => {
    expect(dedupeHorseNumbers([2, 1, 2, 3])).toEqual([2, 1, 3]);
  });

  it("truncates to maxCount", () => {
    expect(dedupeHorseNumbers([1, 2, 3], 2)).toEqual([1, 2]);
  });
});

describe("circledNumber", () => {
  it("maps 1..20 to circled numerals", () => {
    expect(circledNumber(1)).toBe("①");
    expect(circledNumber(20)).toBe("⑳");
  });

  it("falls back to decimal string outside the range", () => {
    expect(circledNumber(0)).toBe("0");
    expect(circledNumber(21)).toBe("21");
  });
});

describe("findWideOdds", () => {
  const wideOdds = [
    { numbers: [1, 2] as [number, number], odds: 2.1 },
    { numbers: [1, 4] as [number, number], odds: 6.5 },
  ];

  it("finds odds regardless of argument order", () => {
    expect(findWideOdds(wideOdds, 2, 1)).toBe(2.1);
    expect(findWideOdds(wideOdds, 1, 2)).toBe(2.1);
  });

  it("finds odds when stored pair order is reversed", () => {
    const unsorted = [{ numbers: [2, 1] as [number, number], odds: 2.1 }];
    expect(findWideOdds(unsorted, 1, 2)).toBe(2.1);
  });

  it("returns undefined when the pair is missing", () => {
    expect(findWideOdds(wideOdds, 2, 3)).toBeUndefined();
  });
});

describe("getHorseOddsLabel", () => {
  const horse = { number: 2, tanshoOdds: 4.5, fukushoOdds: 1.8 };
  const wideOdds = [{ numbers: [1, 2] as [number, number], odds: 2.1 }];

  it("shows fukusho and tansho odds", () => {
    expect(getHorseOddsLabel("fukusho", horse, [], [])).toBe("1.8倍");
    expect(getHorseOddsLabel("tansho", horse, [], [])).toBe("4.5倍");
  });

  it("guides wide selection before both horses are chosen", () => {
    expect(getHorseOddsLabel("wide", horse, [], wideOdds)).toBe("2頭選ぶと表示");
    expect(getHorseOddsLabel("wide", { ...horse, number: 1 }, [1], wideOdds)).toBe(
      "もう1頭選ぶ",
    );
    expect(getHorseOddsLabel("wide", horse, [1], wideOdds)).toBe("2.1倍");
  });

  it("shows pair odds or change hint after two horses are selected", () => {
    expect(getHorseOddsLabel("wide", horse, [1, 2], wideOdds)).toBe("2.1倍");
    expect(
      getHorseOddsLabel("wide", { ...horse, number: 3 }, [1, 2], wideOdds),
    ).toBe("選択解除で変更可");
  });
});
