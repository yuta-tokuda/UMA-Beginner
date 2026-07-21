/** 実行時の不正値でも RangeError にならないよう 0〜5 に収める */
export const clampStatValue = (value: number) => {
  if (!Number.isFinite(value)) return 0;
  return Math.min(5, Math.max(0, Math.trunc(value)));
};
