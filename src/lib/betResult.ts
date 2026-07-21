import { circledNumber } from '@/lib/circledNumber';
import type {
  BetResult,
  BetType,
  Horse,
  PayoutInfo,
  Race,
  RaceResult,
} from '@/types';

export const DEFAULT_BET_AMOUNT = 100;
export const INITIAL_VIRTUAL_BALANCE = 10000;

const sameNumbers = (a: number[], b: number[]) => {
  if (a.length !== b.length) return false;
  const sa = [...a].sort((x, y) => x - y);
  const sb = [...b].sort((x, y) => x - y);
  return sa.every((n, i) => n === sb[i]);
};

const findPayout = (entries: PayoutInfo[], selected: number[]) =>
  entries.find((entry) => sameNumbers(entry.horseNumbers, selected))?.payout ?? 0;

const horseLabel = (horse: Horse | undefined, number: number) =>
  horse ? `${circledNumber(horse.number)}${horse.name}` : `${number}番`;

const finishLabels = (
  finishOrder: number[],
  horseByNumber: Map<number, Horse>,
  count = 3,
) =>
  finishOrder
    .slice(0, count)
    .map((n, i) => `${i + 1}着 ${horseLabel(horseByNumber.get(n), n)}`)
    .join('、');

const buildAiComment = (won: boolean, betType: BetType) => {
  if (won) {
    if (betType === 'wide') return 'ワイドがよく当たりましたね！組み合わせの感覚がつかめてきました。';
    if (betType === 'fukusho') return '複勝は当てやすい買い方です。この調子で次もチャレンジしてみましょう！';
    return '単勝的中おめでとう！本命を見抜く力がありますね。';
  }
  if (betType === 'tansho') {
    return '単勝は1着だけが対象なので難しめです。次は複勝にも挑戦してみましょう。';
  }
  if (betType === 'wide') {
    return 'ワイドは2頭とも3着以内が必要です。人気どころの組み合わせも見てみましょう。';
  }
  return '外れても大丈夫。着順と自分の予想を見比べて、次のレースに活かしましょう。';
};

const buildExplanation = ({
  won,
  betType,
  selectedHorseNumbers,
  appliedResult,
  horseByNumber,
  payout,
}: {
  won: boolean;
  betType: BetType;
  selectedHorseNumbers: number[];
  appliedResult: RaceResult;
  horseByNumber: Map<number, Horse>;
  payout: number;
}) => {
  const finish = finishLabels(appliedResult.finishOrder, horseByNumber);
  const selected = selectedHorseNumbers
    .map((n) => horseLabel(horseByNumber.get(n), n))
    .join('・');

  if (betType === 'tansho') {
    const winner = horseLabel(
      horseByNumber.get(appliedResult.finishOrder[0]!),
      appliedResult.finishOrder[0]!,
    );
    return won
      ? `${selected}が1着。単勝は1着を当てる買い方なので的中です（払戻 ¥${payout.toLocaleString()}）。着順: ${finish}`
      : `${selected}を選びましたが、1着は${winner}でした。単勝は1着だけが的中です。着順: ${finish}`;
  }

  if (betType === 'fukusho') {
    return won
      ? `${selected}が3着以内に入着。複勝は上位3頭が対象なので的中です（払戻 ¥${payout.toLocaleString()}）。着順: ${finish}`
      : `${selected}は3着以内に入れませんでした。複勝は1〜3着なら的中です。着順: ${finish}`;
  }

  if (betType === 'wide') {
    return won
      ? `${selected}の2頭とも3着以内。ワイドは順番不問なので的中です（払戻 ¥${payout.toLocaleString()}）。着順: ${finish}`
      : `${selected}のうち、3着以内に入れなかった馬がいました。ワイドは2頭とも3着以内が必要です。着順: ${finish}`;
  }

  const _exhaustive: never = betType;
  throw new Error(`Unsupported bet type: ${_exhaustive}`);
};

/** 固定結果パターンに対して的中判定・払戻・解説を作る */
export const evaluateBet = ({
  race,
  betType,
  selectedHorseNumbers,
  appliedResult = race.results[0],
}: {
  race: Race;
  betType: BetType;
  selectedHorseNumbers: number[];
  appliedResult?: RaceResult;
}): BetResult => {
  const result = appliedResult ?? race.results[0];
  if (!result) {
    throw new Error(`Race ${race.id} has no result patterns`);
  }

  const horseByNumber = new Map(race.horses.map((horse) => [horse.number, horse]));
  const topThree = result.finishOrder.slice(0, 3);

  let won = false;
  let payout = 0;

  switch (betType) {
    case 'tansho': {
      const [picked] = selectedHorseNumbers;
      won = picked === result.finishOrder[0];
      payout = won ? result.payouts.tansho.payout : 0;
      break;
    }
    case 'fukusho': {
      const [picked] = selectedHorseNumbers;
      won = picked != null && topThree.includes(picked);
      payout = won ? findPayout(result.payouts.fukusho, selectedHorseNumbers) : 0;
      break;
    }
    case 'wide': {
      won = selectedHorseNumbers.every((n) => topThree.includes(n));
      payout = won ? findPayout(result.payouts.wide, selectedHorseNumbers) : 0;
      break;
    }
    default: {
      const _exhaustive: never = betType;
      throw new Error(`Unsupported bet type: ${_exhaustive}`);
    }
  }

  return {
    won,
    payout: won ? payout : 0,
    appliedResult: result,
    explanation: buildExplanation({
      won,
      betType,
      selectedHorseNumbers,
      appliedResult: result,
      horseByNumber,
      payout: won ? payout : 0,
    }),
    aiComment: buildAiComment(won, betType),
  };
};
