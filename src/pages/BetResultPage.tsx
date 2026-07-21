import { Navigate, useParams } from 'react-router-dom';
import { Header } from '@/components/common/Header';
import { StepProgressBar } from '@/components/common/StepProgressBar';
import { BackLink } from '@/components/common/BackLink';
import { getRaceById } from '@/data/races';
import { isValidHorseSelection } from '@/lib/betSelection';
import { useBetStore } from '@/store/useBetStore';
import { BET_TYPE_HORSE_COUNT, BET_TYPE_LABEL } from '@/types';

export const BetResultPage = () => {
  const { raceId } = useParams<{ raceId: string }>();
  const race = raceId ? getRaceById(raceId) : undefined;
  const selectedRaceId = useBetStore((state) => state.selectedRaceId);
  const selectedBetType = useBetStore((state) => state.selectedBetType);
  const selectedHorseNumbers = useBetStore((state) => state.selectedHorseNumbers);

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
  const requiredCount = activeBetType ? BET_TYPE_HORSE_COUNT[activeBetType] : 0;
  const raceHorseNumbers = new Set(race.horses.map((horse) => horse.number));
  const hasValidSelection =
    !!activeBetType &&
    isValidHorseSelection(selectedHorseNumbers, requiredCount, raceHorseNumbers);

  if (!activeBetType) {
    return <Navigate to={`/races/${raceId}/bet/type`} replace />;
  }

  if (!hasValidSelection) {
    return <Navigate to={`/races/${raceId}/bet/horses`} replace />;
  }

  const horseByNumber = new Map(race.horses.map((horse) => [horse.number, horse]));
  const selectedHorses = selectedHorseNumbers.flatMap((n) => {
    const horse = horseByNumber.get(n);
    return horse ? [horse] : [];
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Header balance={10000} />
      <StepProgressBar current={5} />
      <main className="flex-1 p-4">
        <BackLink to={`/races/${raceId}/bet/horses`}>馬選択に戻る</BackLink>
        <h1 className="font-bold text-slate-900 mt-2">確認・結果（準備中）</h1>
        <p className="text-sm text-slate-600 mt-2 leading-relaxed">
          結果発表画面は現在実装中です。次のPRで、的中判定と払い戻しの解説が表示されます。
        </p>
        <p className="text-xs text-slate-500 mt-3">
          現在の選択: {BET_TYPE_LABEL[activeBetType]} /{' '}
          {selectedHorses.map((horse) => `${horse.number}番${horse.name}`).join('・')}
        </p>
      </main>
    </div>
  );
};
