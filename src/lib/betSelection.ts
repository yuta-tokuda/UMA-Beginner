import type { BetType, WideOdds } from '@/types';

/** 選択頭数が必要数と一致し、重複なく当該レースの馬番だけを含むか */
export const isValidHorseSelection = (
  selectedHorseNumbers: number[],
  requiredCount: number,
  raceHorseNumbers: ReadonlySet<number>,
) =>
  selectedHorseNumbers.length === requiredCount &&
  new Set(selectedHorseNumbers).size === requiredCount &&
  selectedHorseNumbers.every((n) => raceHorseNumbers.has(n));

/**
 * 重複を除いた選択に正規化する（順序は維持）。
 * maxCount 指定時は先頭からその件数までに切り詰める。
 */
export const dedupeHorseNumbers = (
  selectedHorseNumbers: number[],
  maxCount?: number,
) => {
  const seen = new Set<number>();
  const result: number[] = [];
  for (const n of selectedHorseNumbers) {
    if (seen.has(n)) continue;
    seen.add(n);
    result.push(n);
    if (maxCount != null && result.length >= maxCount) break;
  }
  return result;
};

/**
 * レース外の馬番・重複を除いた選択に正規化する。
 * 無効値が残ってワイド選択が操作不能になるのを防ぐ。
 */
export const sanitizeHorseSelection = (
  selectedHorseNumbers: number[],
  raceHorseNumbers: ReadonlySet<number>,
  maxCount?: number,
) => {
  const seen = new Set<number>();
  const result: number[] = [];
  for (const n of selectedHorseNumbers) {
    if (!raceHorseNumbers.has(n) || seen.has(n)) continue;
    seen.add(n);
    result.push(n);
    if (maxCount != null && result.length >= maxCount) break;
  }
  return result;
};

/** ワイドオッズを馬番ペア（順不同）で検索する */
export const findWideOdds = (
  wideOdds: readonly WideOdds[],
  a: number,
  b: number,
) => {
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  return wideOdds.find((w) => {
    const x = Math.min(w.numbers[0], w.numbers[1]);
    const y = Math.max(w.numbers[0], w.numbers[1]);
    return x === lo && y === hi;
  })?.odds;
};

type OddsHorse = {
  number: number;
  tanshoOdds: number;
  fukushoOdds: number;
};

/** 馬カードに表示するオッズ文言（買い方・選択状況に応じて変化） */
export const getHorseOddsLabel = (
  betType: BetType,
  horse: OddsHorse,
  selectedHorseNumbers: number[],
  wideOdds: readonly WideOdds[],
) => {
  if (betType === 'fukusho') return `${horse.fukushoOdds.toFixed(1)}倍`;
  if (betType === 'tansho') return `${horse.tanshoOdds.toFixed(1)}倍`;

  const isSelected = selectedHorseNumbers.includes(horse.number);
  const [first, second] = selectedHorseNumbers;

  if (first == null) return '2頭選ぶと表示';

  if (second == null) {
    if (isSelected) return 'もう1頭選ぶ';
    const odds = findWideOdds(wideOdds, first, horse.number);
    return odds != null ? `${odds.toFixed(1)}倍` : '—';
  }

  if (isSelected) {
    const odds = findWideOdds(wideOdds, first, second);
    return odds != null ? `${odds.toFixed(1)}倍` : '—';
  }

  return '選択解除で変更可';
};
