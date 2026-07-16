import type { Race } from '@/types';

// ─── レースデータ（固定モック） ───────────────────────────────────────────────
// README「8. ダミーデータ方針」に基づく最小構成。
// wideOdds は出走馬の全ペア（C(n,2)）を揃える。

export const races: Race[] = [
  {
    id: 'japan-derby',
    name: '日本ダービー',
    difficulty: 'easy',
    distance: 2400,
    surface: 'turf',
    venue: '東京競馬場',
    description: '3歳馬の頂点を決める大一番。実力馬がそろい、初心者でも楽しめる一戦です。',
    highlights: '芝2400mの王道コース。人気馬がそのまま好走しやすい傾向。',
    horses: [
      {
        id: 'japan-derby-1',
        number: 1,
        name: 'ディープ',
        tanshoOdds: 1.2,
        fukushoOdds: 1.1,
        stats: { speed: 5, stamina: 4, power: 4 },
        description: '圧倒的な人気を集める本命馬。',
      },
      {
        id: 'japan-derby-2',
        number: 2,
        name: 'サクラ',
        tanshoOdds: 4.5,
        fukushoOdds: 1.8,
        stats: { speed: 4, stamina: 4, power: 3 },
        description: '安定した走りが持ち味の対抗馬。',
      },
      {
        id: 'japan-derby-3',
        number: 3,
        name: 'ナリタ',
        tanshoOdds: 8.0,
        fukushoOdds: 2.6,
        stats: { speed: 3, stamina: 5, power: 3 },
        description: '長い直線での粘り強さが武器。',
      },
      {
        id: 'japan-derby-4',
        number: 4,
        name: 'マチカネ',
        tanshoOdds: 15.0,
        fukushoOdds: 4.2,
        stats: { speed: 3, stamina: 3, power: 4 },
        description: '一発の魅力がある穴馬。',
      },
    ],
    wideOdds: [
      { numbers: [1, 2], odds: 2.1 },
      { numbers: [1, 3], odds: 3.4 },
      { numbers: [1, 4], odds: 6.5 },
      { numbers: [2, 3], odds: 5.8 },
      { numbers: [2, 4], odds: 9.8 },
      { numbers: [3, 4], odds: 12.5 },
    ],
    results: [
      {
        id: 'japan-derby-result-1',
        finishOrder: [1, 2, 3, 4],
        payouts: {
          tansho: { horseNumbers: [1], payout: 120 },
          fukusho: [
            { horseNumbers: [1], payout: 110 },
            { horseNumbers: [2], payout: 180 },
            { horseNumbers: [3], payout: 260 },
          ],
          // 的中ワイドのみ（上位3頭の組み合わせ）。wideOdds の全ペアとは別物。
          wide: [
            { horseNumbers: [1, 2], payout: 210 },
            { horseNumbers: [1, 3], payout: 340 },
            { horseNumbers: [2, 3], payout: 580 },
          ],
        },
      },
    ],
  },
  {
    id: 'oka-sho',
    name: '桜花賞',
    difficulty: 'normal',
    distance: 1600,
    surface: 'turf',
    venue: '阪神競馬場',
    description: '3歳牝馬クラシック第一弾。スピードとキレが問われる一戦です。',
    highlights: '芝1600mのマイル戦。展開次第で波乱もあり得る。',
    horses: [
      {
        id: 'oka-sho-1',
        number: 1,
        name: 'ハルウララ',
        tanshoOdds: 3.0,
        fukushoOdds: 1.5,
        stats: { speed: 5, stamina: 3, power: 3 },
        description: '瞬発力に優れた人気馬。',
      },
      {
        id: 'oka-sho-2',
        number: 2,
        name: 'キタサン',
        tanshoOdds: 5.5,
        fukushoOdds: 2.0,
        stats: { speed: 4, stamina: 3, power: 3 },
        description: '好位から抜け出すのが得意。',
      },
      {
        id: 'oka-sho-3',
        number: 3,
        name: 'トウカイ',
        tanshoOdds: 9.5,
        fukushoOdds: 3.1,
        stats: { speed: 3, stamina: 4, power: 3 },
        description: '道悪も苦にしないタフさが持ち味。',
      },
      {
        id: 'oka-sho-4',
        number: 4,
        name: 'メジロ',
        tanshoOdds: 20.0,
        fukushoOdds: 5.8,
        stats: { speed: 3, stamina: 3, power: 4 },
        description: '穴人気を集める伏兵。',
      },
    ],
    wideOdds: [
      { numbers: [1, 2], odds: 3.2 },
      { numbers: [1, 3], odds: 5.1 },
      { numbers: [1, 4], odds: 8.5 },
      { numbers: [2, 3], odds: 7.6 },
      { numbers: [2, 4], odds: 11.0 },
      { numbers: [3, 4], odds: 15.0 },
    ],
    results: [
      {
        id: 'oka-sho-result-1',
        finishOrder: [2, 1, 3, 4],
        payouts: {
          tansho: { horseNumbers: [2], payout: 550 },
          fukusho: [
            { horseNumbers: [2], payout: 210 },
            { horseNumbers: [1], payout: 150 },
            { horseNumbers: [3], payout: 310 },
          ],
          // finishOrder [2,1,3,4] → 的中は 1・2・3 の組み合わせ
          wide: [
            { horseNumbers: [1, 2], payout: 320 },
            { horseNumbers: [1, 3], payout: 510 },
            { horseNumbers: [2, 3], payout: 610 },
          ],
        },
      },
    ],
  },
  {
    id: 'arima-kinen',
    name: '有馬記念',
    difficulty: 'normal',
    distance: 2500,
    surface: 'turf',
    venue: '中山競馬場',
    description: '古馬の王者を決める年末の大一番。ファン投票で選ばれた人気馬が集結します。',
    highlights: '芝2500mの持久力コース。道中の駆け引きと最後の直線での踏ん張りが見どころ。',
    horses: [
      {
        id: 'arima-kinen-1',
        number: 1,
        name: 'オルフェ',
        tanshoOdds: 2.5,
        fukushoOdds: 1.3,
        stats: { speed: 4, stamina: 5, power: 4 },
        description: '長距離戦を得意とする絶対的王者。',
      },
      {
        id: 'arima-kinen-2',
        number: 2,
        name: 'ゴールド',
        tanshoOdds: 6.0,
        fukushoOdds: 2.2,
        stats: { speed: 3, stamina: 4, power: 4 },
        description: '安定感抜群のベテラン。',
      },
      {
        id: 'arima-kinen-3',
        number: 3,
        name: 'キセキ',
        tanshoOdds: 10.0,
        fukushoOdds: 3.0,
        stats: { speed: 3, stamina: 5, power: 3 },
        description: '長丁場に強いスタミナ自慢。',
      },
      {
        id: 'arima-kinen-4',
        number: 4,
        name: 'リスグラ',
        tanshoOdds: 18.0,
        fukushoOdds: 5.0,
        stats: { speed: 4, stamina: 3, power: 3 },
        description: '一瞬の切れ味に魅力がある伏兵。',
      },
    ],
    wideOdds: [
      { numbers: [1, 2], odds: 2.8 },
      { numbers: [1, 3], odds: 4.2 },
      { numbers: [1, 4], odds: 7.0 },
      { numbers: [2, 3], odds: 6.5 },
      { numbers: [2, 4], odds: 10.5 },
      { numbers: [3, 4], odds: 14.0 },
    ],
    results: [
      {
        id: 'arima-kinen-result-1',
        finishOrder: [1, 3, 2, 4],
        payouts: {
          tansho: { horseNumbers: [1], payout: 250 },
          fukusho: [
            { horseNumbers: [1], payout: 130 },
            { horseNumbers: [3], payout: 240 },
            { horseNumbers: [2], payout: 190 },
          ],
          // finishOrder [1,3,2,4] → 的中は 1・2・3 の組み合わせ
          wide: [
            { horseNumbers: [1, 2], payout: 280 },
            { horseNumbers: [1, 3], payout: 420 },
            { horseNumbers: [2, 3], payout: 650 },
          ],
        },
      },
    ],
  },
];

export const getRaceById = (raceId: string): Race | undefined =>
  races.find((race) => race.id === raceId);
