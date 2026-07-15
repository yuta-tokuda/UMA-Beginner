import type { Race } from '@/types';

// ─── レースデータ（固定モック） ───────────────────────────────────────────────
// README「8. ダミーデータ方針」に基づく最小構成。
// 買い方選択・馬選択以降の画面は本PRでは未実装のため、
// horses / wideOdds / results はレース詳細表示に必要な範囲で用意している。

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
      { numbers: [2, 3], odds: 5.8 },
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
      { numbers: [2, 3], odds: 7.6 },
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
          wide: [
            { horseNumbers: [1, 2], payout: 320 },
            { horseNumbers: [2, 3], payout: 610 },
            { horseNumbers: [1, 3], payout: 510 },
          ],
        },
      },
    ],
  },
];

export const getRaceById = (raceId: string): Race | undefined =>
  races.find((race) => race.id === raceId);
