// ─── 馬券種類 ───────────────────────────────────────────────────────────────

/** 単勝・複勝・ワイド */
export type BetType = 'tansho' | 'fukusho' | 'wide';

/** 5段階評価（1=低, 5=高） */
export type FiveScale = 1 | 2 | 3 | 4 | 5;

/** BetType ごとの選択頭数 */
export const BET_TYPE_HORSE_COUNT: Record<BetType, number> = {
  tansho: 1,
  fukusho: 1,
  wide: 2,
};

/** BetType の短い表示名 */
export const BET_TYPE_LABEL: Record<BetType, string> = {
  tansho: '単勝',
  fukusho: '複勝',
  wide: 'ワイド',
};

/** 買い方の表示用メタ情報 */
export interface BetTypeMeta {
  type: BetType;
  label: string;
  /** やさしい説明文 */
  description: string;
  /** 当てやすさ（1=難, 5=易） */
  winEase: FiveScale;
  /** 配当期待度（1=低, 5=高） */
  payoutLevel: FiveScale;
}

// ─── レース ──────────────────────────────────────────────────────────────────

/** レース難易度 */
export type Difficulty = 'easy' | 'normal';

/** 馬場 */
export type Surface = 'turf' | 'dirt';

// ─── 馬 ──────────────────────────────────────────────────────────────────────

/** 馬の簡易指標（スマホ表示向けに 1〜5 の整数） */
export interface HorseStats {
  speed: FiveScale;
  stamina: FiveScale;
  power: FiveScale;
}

export interface Horse {
  id: string;
  /** 馬番（1 始まり） */
  number: number;
  name: string;
  /** 単勝オッズ */
  tanshoOdds: number;
  /** 複勝オッズ（最低〜最高の範囲を文字列で持つ場合もあるため最低値） */
  fukushoOdds: number;
  stats: HorseStats;
  /** レース詳細画面での馬紹介文 */
  description?: string;
}

/** ワイドオッズ（馬番ペアごとに固定） */
export interface WideOdds {
  /** [馬番A, 馬番B] — 小さい順 */
  numbers: [number, number];
  odds: number;
}

// ─── レース結果 ───────────────────────────────────────────────────────────────

/** 払い戻し情報（1件分） */
export interface PayoutInfo {
  /** 対象馬番（ワイドは2頭） */
  horseNumbers: number[];
  /** 100円あたりの払い戻し金額 */
  payout: number;
}

/** 1レース分の結果パターン（JSONに複数パターン格納） */
export interface RaceResult {
  id: string;
  /** 着順（馬番の配列、index 0 = 1着） */
  finishOrder: number[];
  payouts: {
    tansho: PayoutInfo;
    fukusho: PayoutInfo[];
    wide: PayoutInfo[];
  };
}

// ─── レース ──────────────────────────────────────────────────────────────────

export interface Race {
  id: string;
  name: string;
  difficulty: Difficulty;
  /** 距離（m） */
  distance: number;
  surface: Surface;
  /** 開催場所（例：東京競馬場） */
  venue: string;
  /** レース概要 */
  description: string;
  /** 見どころ */
  highlights: string;
  horses: Horse[];
  wideOdds: WideOdds[];
  /** 固定結果パターン（1〜3種程度） */
  results: RaceResult[];
}

// ─── 馬券購入 ─────────────────────────────────────────────────────────────────

/** ユーザーが作成した馬券 */
export interface BetTicket {
  betType: BetType;
  /** 選択した馬番（tansho/fukusho=1頭, wide=2頭） */
  selectedHorseNumbers: number[];
  /** 購入金額（100円単位） */
  amount: number;
}

/** 賭けの結果 */
export interface BetResult {
  won: boolean;
  /** 払い戻し金額（外れは 0） */
  payout: number;
  /** 適用された結果パターン */
  appliedResult: RaceResult;
  /** なぜ当たった/外れたかの解説 */
  explanation: string;
  /** AI振り返りコメント */
  aiComment?: string;
}

// ─── 購入履歴 ─────────────────────────────────────────────────────────────────

export interface PurchaseHistory {
  id: string;
  raceId: string;
  raceName: string;
  ticket: BetTicket;
  result: BetResult;
  timestamp: number;
}

// ─── 購入フロー全体の状態（Zustand store で使用） ──────────────────────────────

export interface BetState {
  /** 選択中のレース ID */
  selectedRaceId: string | null;
  /** 選択中の買い方 */
  selectedBetType: BetType | null;
  /** 選択中の馬番リスト */
  selectedHorseNumbers: number[];
  /** 購入金額 */
  betAmount: number;
  /** 仮想所持金（LocalStorage で永続化） */
  virtualBalance: number;
  /** 結果（null = 未確定） */
  result: BetResult | null;
  /** セッション内の購入履歴 */
  history: PurchaseHistory[];
}
