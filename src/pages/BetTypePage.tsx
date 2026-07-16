import type { BetType, BetTypeMeta, FiveScale } from '@/types';
import { useNavigate, useParams } from 'react-router-dom';
import { Header } from '@/components/common/Header';
import { StepProgressBar } from '@/components/common/StepProgressBar';
import { BackLink } from '@/components/common/BackLink';
import { PrimaryButton } from '@/components/common/PrimaryButton';
import { getRaceById } from '@/data/races';
import { useBetStore } from '@/store/useBetStore';
import { BET_TYPE_HORSE_COUNT } from '@/types';

const BET_TYPE_META: BetTypeMeta[] = [
  {
    type: 'tansho',
    label: '単勝（たんしょう）',
    description: '1着になる馬を1頭だけ当てる、いちばんシンプルな買い方です。',
    winEase: 3,
    payoutLevel: 3,
  },
  {
    type: 'fukusho',
    label: '複勝（ふくしょう）',
    description: '3着以内に入る馬を1頭当てます。はじめての人におすすめです。',
    winEase: 5,
    payoutLevel: 1,
  },
  {
    type: 'wide',
    label: 'ワイド',
    description: '選んだ2頭がどちらも3着以内に入れば当たり。順番は問いません。',
    winEase: 4,
    payoutLevel: 2,
  },
];

const DotScale = ({ value }: { value: FiveScale }) => (
  <span aria-label={`${value} / 5`} className="tracking-tight">
    <span aria-hidden="true" className="text-green-500">
      {'●'.repeat(value)}
    </span>
    <span aria-hidden="true" className="text-slate-200">
      {'●'.repeat(5 - value)}
    </span>
  </span>
);

const EXAMPLE_TEXT: Record<BetType, string> = {
  tansho: '例: 3番を選んで、その馬が1着なら当たり。',
  fukusho: '例: 3番を選んで、1〜3着のどれかに入れば当たり。',
  wide: '例: 3番と7番を選んで、2頭とも3着以内なら当たり。',
};

export const BetTypePage = () => {
  const navigate = useNavigate();
  const { raceId } = useParams<{ raceId: string }>();
  const race = raceId ? getRaceById(raceId) : undefined;

  const selectedRaceId = useBetStore((state) => state.selectedRaceId);
  const selectedBetType = useBetStore((state) => state.selectedBetType);
  const setSelectedRaceId = useBetStore((state) => state.setSelectedRaceId);
  const setSelectedBetType = useBetStore((state) => state.setSelectedBetType);

  if (!race || !raceId) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header balance={10000} />
        <main className="flex-1 p-4">
          <BackLink to="/races">レース一覧に戻る</BackLink>
          <p className="text-sm text-slate-600 mt-3">レースが見つかりませんでした。</p>
        </main>
      </div>
    );
  }

  const activeBetType = selectedRaceId === raceId ? selectedBetType : null;

  const handleSelect = (betType: BetType) => {
    setSelectedRaceId(raceId);
    setSelectedBetType(betType);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header balance={10000} />
      <StepProgressBar current={3} />
      <main className="flex-1 p-4">
        <BackLink to={`/races/${raceId}`}>レース詳細に戻る</BackLink>
        <h1 className="font-bold text-slate-900 mt-2">買い方を選ぼう</h1>
        <p className="text-xs text-slate-500 mt-1 mb-3">{race.name}で使う買い方を1つ選びます。</p>

        <ul className="space-y-3">
          {BET_TYPE_META.map((meta) => {
            const isSelected = activeBetType === meta.type;

            return (
              <li key={meta.type}>
                <button
                  type="button"
                  onClick={() => handleSelect(meta.type)}
                  aria-pressed={isSelected}
                  className={[
                    'w-full text-left rounded-xl border p-3 transition-colors',
                    isSelected
                      ? 'border-green-500 bg-green-50'
                      : 'border-slate-200 bg-white hover:border-green-300',
                  ].join(' ')}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold text-slate-800">{meta.label}</p>
                    <span className="text-[11px] text-slate-500">
                      {BET_TYPE_HORSE_COUNT[meta.type]}頭選択
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{meta.description}</p>
                  <p className="text-[11px] text-slate-500 mt-2">{EXAMPLE_TEXT[meta.type]}</p>
                  <div className="mt-2 flex items-center gap-3 text-[11px] text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      当てやすさ <DotScale value={meta.winEase} />
                    </span>
                    <span className="inline-flex items-center gap-1">
                      配当期待度 <DotScale value={meta.payoutLevel} />
                    </span>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-4">
          <PrimaryButton
            disabled={!activeBetType}
            onClick={() => navigate(`/races/${raceId}/bet/horses`)}
          >
            次へ：馬を選ぶ →
          </PrimaryButton>
          <p className="text-[11px] text-slate-500 text-center mt-2">
            選んだ買い方は次の画面でも変更できます。
          </p>
        </div>
      </main>
    </div>
  );
};
