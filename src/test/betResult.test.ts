import { describe, expect, it } from "vitest";
import { evaluateBet } from "@/lib/betResult";
import { races } from "@/data/races";
import type { BetType } from "@/types";

describe("evaluateBet", () => {
  const [race] = races;
  const result = race.results[0]!;

  it("marks tansho as won when the first place horse is selected", () => {
    const evaluation = evaluateBet({
      race,
      betType: "tansho",
      selectedHorseNumbers: [result.finishOrder[0]!],
      appliedResult: result,
    });

    expect(evaluation.won).toBe(true);
    expect(evaluation.payout).toBe(result.payouts.tansho.payout);
    expect(evaluation.explanation).toContain("的中");
    expect(evaluation.aiComment).toBeTruthy();
  });

  it("marks tansho as lost when another horse is selected", () => {
    const evaluation = evaluateBet({
      race,
      betType: "tansho",
      selectedHorseNumbers: [result.finishOrder[1]!],
      appliedResult: result,
    });

    expect(evaluation.won).toBe(false);
    expect(evaluation.payout).toBe(0);
    expect(evaluation.explanation).toContain("1着だけ");
  });

  it("marks fukusho as won for a top-3 horse", () => {
    const third = result.finishOrder[2]!;
    const evaluation = evaluateBet({
      race,
      betType: "fukusho",
      selectedHorseNumbers: [third],
      appliedResult: result,
    });

    expect(evaluation.won).toBe(true);
    expect(evaluation.payout).toBe(
      result.payouts.fukusho.find((p) => p.horseNumbers[0] === third)?.payout,
    );
  });

  it("marks wide as won for a top-3 pair regardless of order", () => {
    const [a, b] = result.finishOrder;
    const evaluation = evaluateBet({
      race,
      betType: "wide",
      selectedHorseNumbers: [b!, a!],
      appliedResult: result,
    });

    expect(evaluation.won).toBe(true);
    expect(evaluation.payout).toBeGreaterThan(0);
  });

  it("marks wide as lost when a horse is outside the top 3", () => {
    const evaluation = evaluateBet({
      race,
      betType: "wide",
      selectedHorseNumbers: [result.finishOrder[0]!, result.finishOrder[3]!],
      appliedResult: result,
    });

    expect(evaluation.won).toBe(false);
    expect(evaluation.payout).toBe(0);
  });

  it("throws for an unsupported bet type at runtime", () => {
    expect(() =>
      evaluateBet({
        race,
        betType: "umaren" as BetType,
        selectedHorseNumbers: [1],
        appliedResult: result,
      }),
    ).toThrow("Unsupported bet type: umaren");
  });
});
