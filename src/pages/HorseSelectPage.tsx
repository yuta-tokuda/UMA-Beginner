import { Navigate, useParams } from 'react-router-dom';
import { Header } from '@/components/common/Header';
import { StepProgressBar } from '@/components/common/StepProgressBar';
import { BackLink } from '@/components/common/BackLink';
import { getRaceById } from '@/data/races';
import { useBetStore } from '@/store/useBetStore';
import { BET_TYPE_HORSE_COUNT } from '@/types';

const BET_TYPE_LABEL = {
  tansho: '単勝',
  fukusho: '複勝',
  wide: 'ワイド',
} as const;

export const HorseSelectPage = () => {
  const { raceId } = useParams<{ raceId: string }>();
  const race = raceId ? getRaceById(raceId) : undefined;
  const selectedRaceId = useBetStore((state) => state.selectedRaceId);
  const selectedBetType = useBetStore((state) => state.selectedBetType);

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

  if (!activeBetType) {
    return <Navigate to={`/races/${raceId}/bet/type`} replace />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header balance={10000} />
      <StepProgressBar current={4} />
      <main className="flex-1 p-4">
        <BackLink to={`/races/${raceId}/bet/type`}>買い方選択に戻る</BackLink>
        <h1 className="font-bold text-slate-900 mt-2">馬を選ぼう（準備中）</h1>
        <p className="text-sm text-slate-600 mt-2 leading-relaxed">
          馬選択画面は現在実装中です。次のPRで、{race.name}
          の出走馬から選べるようになります。
        </p>
        <p className="text-xs text-slate-500 mt-3">
          現在の選択: {BET_TYPE_LABEL[activeBetType]}（
          {BET_TYPE_HORSE_COUNT[activeBetType]}頭選択）
        </p>
      </main>
    </div>
  );
};
