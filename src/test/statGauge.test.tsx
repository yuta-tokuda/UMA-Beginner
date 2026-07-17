import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StatGauge } from "@/components/common/StatGauge";
import { clampStatValue } from "@/lib/clampStatValue";

describe("clampStatValue", () => {
  it("keeps values within 0..5", () => {
    expect(clampStatValue(3)).toBe(3);
    expect(clampStatValue(0)).toBe(0);
    expect(clampStatValue(5)).toBe(5);
  });

  it("clamps out-of-range and non-finite values", () => {
    expect(clampStatValue(-1)).toBe(0);
    expect(clampStatValue(6)).toBe(5);
    expect(clampStatValue(3.9)).toBe(3);
    expect(clampStatValue(Number.NaN)).toBe(0);
    expect(clampStatValue(Number.POSITIVE_INFINITY)).toBe(0);
  });
});

describe("StatGauge", () => {
  it("does not throw when an out-of-range value is passed at runtime", () => {
    expect(() =>
      render(
        <StatGauge
          label="スピード"
          // 実行時防御の確認（型上は FiveScale 想定）
          value={99 as never}
        />,
      ),
    ).not.toThrow();

    expect(screen.getByLabelText("スピード 5 / 5")).toBeInTheDocument();
  });
});
