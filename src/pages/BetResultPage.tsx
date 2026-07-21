import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { Header } from '@/components/common/Header';
import { StepProgressBar } from '@/components/common/StepProgressBar';
import { BackLink } from '@/components/common/BackLink';
import { PrimaryButton } from '@/components/common/PrimaryButton';
import { getRaceById } from '@/data/races';
import { isValidHorseSelection } from '@/lib/betSelection';
import { circledNumber } from '@/lib/circledNumber';
import { useBetStore } from '@/store/useBetStore';
import { BET_TYPE_HORSE_COUNT, BET_TYPE_LABEL, type Horse } from '@/types';

const formatYen = (amount: number) => `¥${amount.toLocaleString()}`;

const formatSignedYen = (amount: number) => {
  if (amount > 0) return `+${formatYen(amount)}`;
  if (amount < 0) return `-${formatYen(Math.abs(amount))}`;
  return formatYen(0);
};

const horseSummary = (horses: Horse[]) =>
  horses.map((horse) => `${circledNumber(horse.number)}${horse.name}`).join('・');

export const BetResultPage = () => {
  const navigate = useNavigate();
  const { raceId } = useParams<{ raceId: string }>();
  const race = raceId ? getRaceById(raceId) : undefined;

  const selectedRaceId = useBetStore((state) => state.selectedRaceId);
  const selectedBetType = useBetStore((state) => state.selectedBetType);
  const selectedHorseNumbers = useBetStore((state) => state.selectedHorseNumbers);
  const betAmount = useBetStore((state) => state.betAmount);
  const virtualBalance = useBetStore((state) => state.virtualBalance);
  const result = useBetStore((state) => state.result);
  const placeBet = useBetStore((state) => state.placeBet);
  const clearResult = useBetStore((state) => state.clearResult);
  const clearBetSelection = useBetStore((state) => state.clearBetSelection);
  const setSelectedHorseNumbers = useBetStore(
    (state) => state.setSelectedHorseNumbers,
  );

  if (!race || !raceId) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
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

  const canAfford = virtualBalance >= betAmount;
  const finishOrder = result?.appliedResult.finishOrder ?? [];

  const handlePurchase = () => {
    const outcome = placeBet(race);
    if (!outcome.ok && outcome.reason === 'insufficient') {
      return;
    }
  };

  // ルートクリアを遷移後に遅延し、結果画面のガード <Navigate> が遷移先を上書きしないようにする
  const handleRetrySameBetType = () => {
    navigate(`/races/${raceId}/bet/horses`, { replace: true });
    window.setTimeout(() => {
      setSelectedHorseNumbers([]);
      clearResult();
    }, 0);
  };

  const handleRetryOtherBetType = () => {
    navigate(`/races/${raceId}/bet/type`, { replace: true });
    window.setTimeout(() => {
      useBetStore.setState({
        selectedBetType: null,
        selectedHorseNumbers: [],
        result: null,
      });
    }, 0);
  };

  const handleGoRaceList = () => {
    navigate('/races', { replace: true });
    window.setTimeout(() => {
      clearBetSelection();
    }, 0);
  };

  if (result) {
    const profit = result.payout - betAmount;

    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <StepProgressBar current={5} />
        <main className="flex-1 flex flex-col">
          <div
            className={[
              'p-6 text-center',
              result.won
                ? 'bg-gradient-to-b from-yellow-300 to-yellow-400'
                : 'bg-gradient-to-b from-slate-200 to-slate-300',
            ].join(' ')}
          >
            <p className="text-3xl" aria-hidden="true">
              {result.won ? '🎉' : '💧'}
            </p>
            <h1
              className={[
                'font-bold text-2xl mt-1',
                result.won ? 'text-yellow-900' : 'text-slate-700',
              ].join(' ')}
            >
              {result.won ? '当たり！' : '外れ…'}
            </h1>
            <p className="text-sm text-slate-600 mt-2">払い戻し</p>
            <p
              className={[
                'text-3xl font-bold',
                result.won ? 'text-yellow-900' : 'text-slate-700',
              ].join(' ')}
            >
              {formatYen(result.payout)}
            </p>
            <p
              className={[
                'text-sm font-medium mt-1',
                profit >= 0 ? 'text-yellow-900' : 'text-slate-600',
              ].join(' ')}
            >
              収支 {formatSignedYen(profit)}
            </p>
          </div>

          <div className="flex-1 p-4 flex flex-col gap-3">
            <section className="bg-slate-50 rounded-xl p-3">
              <h2 className="text-sm font-bold text-slate-800 mb-1">着順</h2>
              <ol className="text-xs text-slate-600 space-y-0.5">
                {finishOrder.map((number, index) => {
                  const horse = horseByNumber.get(number);
                  return (
                    <li key={`${number}-${index}`}>
                      {index + 1}着 {horse ? `${circledNumber(horse.number)}${horse.name}` : `${number}番`}
                    </li>
                  );
                })}
              </ol>
            </section>

            <section className="bg-slate-50 rounded-xl p-3">
              <h2 className="text-sm font-bold text-slate-800 mb-1">
                {result.won ? 'なぜ当たった？' : 'なぜ外れた？'}
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">{result.explanation}</p>
            </section>

            {result.aiComment && (
              <section className="bg-green-50 rounded-xl p-3">
                <h2 className="text-sm font-bold text-green-800 mb-1">ひとことアドバイス</h2>
                <p className="text-xs text-green-800 leading-relaxed">{result.aiComment}</p>
              </section>
            )}

            <div className="mt-auto space-y-2 pt-2">
              <PrimaryButton onClick={handleRetrySameBetType}>もう一度同じ買い方</PrimaryButton>
              <PrimaryButton variant="outline" onClick={handleRetryOtherBetType}>
                別の買い方で再挑戦
              </PrimaryButton>
              <PrimaryButton variant="outline" onClick={handleGoRaceList}>
                別のレースへ
              </PrimaryButton>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const balanceAfterPurchase = virtualBalance - betAmount;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <StepProgressBar current={5} />
      <main className="flex-1 p-4 flex flex-col">
        <BackLink to={`/races/${raceId}/bet/horses`}>馬選択に戻る</BackLink>
        <h1 className="font-bold text-slate-900 mt-2">購入内容の確認</h1>
        <p className="text-xs text-slate-500 mt-1 mb-4">
          内容を確認してから、仮想マネーで購入します。
        </p>

        <section className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
          <div>
            <p className="text-[11px] text-slate-400">レース</p>
            <p className="text-sm font-bold text-slate-800">{race.name}</p>
          </div>
          <div>
            <p className="text-[11px] text-slate-400">買い方</p>
            <p className="text-sm font-bold text-slate-800">
              {BET_TYPE_LABEL[activeBetType]}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-slate-400">選んだ馬</p>
            <p className="text-sm font-bold text-slate-800">
              {horseSummary(selectedHorses)}
            </p>
          </div>
          <div className="border-t border-slate-100 pt-3 flex items-center justify-between">
            <span className="text-sm text-slate-600">購入金額</span>
            <span className="text-sm font-bold text-slate-900">{formatYen(betAmount)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-600">購入後の残高（的中前）</span>
            <span className="text-sm font-mono text-slate-700">
              {formatYen(balanceAfterPurchase)}
            </span>
          </div>
        </section>

        {!canAfford && (
          <p className="text-xs text-red-600 mt-3">
            残高が足りません。別のレースへ戻るか、ページを再読み込みして残高を確認してください。
          </p>
        )}

        <div className="mt-auto pt-4">
          <PrimaryButton disabled={!canAfford} onClick={handlePurchase}>
            この内容で購入する
          </PrimaryButton>
          <p className="text-[11px] text-slate-500 text-center mt-2">
            実際のお金は一切使いません。
          </p>
        </div>
      </main>
    </div>
  );
};
