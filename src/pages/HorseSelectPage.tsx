import { useEffect, useMemo } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { Header } from '@/components/common/Header';
import { StepProgressBar } from '@/components/common/StepProgressBar';
import { BackLink } from '@/components/common/BackLink';
import { PrimaryButton } from '@/components/common/PrimaryButton';
import { StatGauge } from '@/components/common/StatGauge';
import { getRaceById } from '@/data/races';
import {
  getHorseOddsLabel,
  isValidHorseSelection,
  sanitizeHorseSelection,
} from '@/lib/betSelection';
import { circledNumber } from '@/lib/circledNumber';
import { useBetStore } from '@/store/useBetStore';
import { BET_TYPE_HORSE_COUNT, BET_TYPE_LABEL } from '@/types';

export const HorseSelectPage = () => {
  const navigate = useNavigate();
  const { raceId } = useParams<{ raceId: string }>();
  const race = raceId ? getRaceById(raceId) : undefined;
  const selectedRaceId = useBetStore((state) => state.selectedRaceId);
  const selectedBetType = useBetStore((state) => state.selectedBetType);
  const selectedHorseNumbers = useBetStore((state) => state.selectedHorseNumbers);
  const setSelectedHorseNumbers = useBetStore(
    (state) => state.setSelectedHorseNumbers,
  );
  const toggleHorseNumber = useBetStore((state) => state.toggleHorseNumber);

  const activeBetType =
    race && raceId && selectedRaceId === raceId ? selectedBetType : null;

  const raceHorseNumbers = useMemo(
    () => new Set(race?.horses.map((horse) => horse.number) ?? []),
    [race],
  );

  useEffect(() => {
    if (!race || !activeBetType) return;

    const sanitized = sanitizeHorseSelection(
      selectedHorseNumbers,
      raceHorseNumbers,
      BET_TYPE_HORSE_COUNT[activeBetType],
    );
    const changed =
      sanitized.length !== selectedHorseNumbers.length ||
      sanitized.some((n, i) => n !== selectedHorseNumbers[i]);

    if (changed) {
      setSelectedHorseNumbers(sanitized);
    }
  }, [
    race,
    activeBetType,
    selectedHorseNumbers,
    raceHorseNumbers,
    setSelectedHorseNumbers,
  ]);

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

  if (!activeBetType) {
    return <Navigate to={`/races/${raceId}/bet/type`} replace />;
  }

  const requiredCount = BET_TYPE_HORSE_COUNT[activeBetType];
  // store 同期前でも無効値で全ボタン disabled にしないよう、表示・判定は正規化後を使う
  const effectiveSelection = sanitizeHorseSelection(
    selectedHorseNumbers,
    raceHorseNumbers,
    requiredCount,
  );
  const isReady = isValidHorseSelection(
    effectiveSelection,
    requiredCount,
    raceHorseNumbers,
  );
  const atMultiSelectLimit =
    requiredCount > 1 && effectiveSelection.length >= requiredCount;

  const handleConfirm = () => {
    // 結果画面は raw store を検証するため、遷移前に表示中の正規化結果で同期する
    setSelectedHorseNumbers(effectiveSelection);
    navigate(`/races/${raceId}/bet/result`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header balance={10000} />
      <StepProgressBar current={4} />
      <main className="flex-1 p-4 flex flex-col">
        <BackLink to={`/races/${raceId}/bet/type`}>買い方選択に戻る</BackLink>
        <h1 className="font-bold text-slate-900 mt-2">
          {BET_TYPE_LABEL[activeBetType]}：{requiredCount}頭選んでください
        </h1>
        <p className="text-xs text-slate-500 mt-1 mb-3">
          {effectiveSelection.length}/{requiredCount}頭選択中
          {activeBetType === 'wide' && '（順番は問いません）'}
          {atMultiSelectLimit && ' — 別の馬を選ぶには、先に選択を外してください'}
        </p>

        <ul className="grid grid-cols-2 gap-2 flex-1 content-start">
          {race.horses.map((horse) => {
            const isSelected = effectiveSelection.includes(horse.number);
            const isDisabled = atMultiSelectLimit && !isSelected;
            const oddsLabel = getHorseOddsLabel(
              activeBetType,
              horse,
              effectiveSelection,
              race.wideOdds,
            );

            return (
              <li key={horse.id}>
                <button
                  type="button"
                  onClick={() => toggleHorseNumber(horse.number, requiredCount)}
                  aria-pressed={isSelected}
                  disabled={isDisabled}
                  className={[
                    'w-full h-full text-left rounded-xl border p-3 transition-colors',
                    isSelected
                      ? 'border-green-500 bg-green-50'
                      : 'border-slate-200 bg-white hover:border-green-300',
                    isDisabled ? 'opacity-50 cursor-not-allowed hover:border-slate-200' : '',
                  ].join(' ')}
                >
                  <div className="flex items-center justify-between gap-1">
                    <p className="text-sm font-bold text-slate-800">
                      {circledNumber(horse.number)}
                      {horse.name}
                    </p>
                    {isSelected && (
                      <span className="text-green-500 text-sm" aria-hidden="true">
                        ✓
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 font-mono mt-0.5 mb-2">
                    {oddsLabel}
                  </p>
                  <div className="space-y-0.5">
                    <StatGauge label="スピード" value={horse.stats.speed} variant="row" />
                    <StatGauge label="スタミナ" value={horse.stats.stamina} variant="row" />
                    <StatGauge label="パワー" value={horse.stats.power} variant="row" />
                  </div>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-4">
          <PrimaryButton disabled={!isReady} onClick={handleConfirm}>
            確認する →
          </PrimaryButton>
          <p className="text-[11px] text-slate-500 text-center mt-2">
            次の画面で内容を確認して結果を見ます。
          </p>
        </div>
      </main>
    </div>
  );
};
