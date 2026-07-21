import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '@/components/common/Header';
import { StepProgressBar } from '@/components/common/StepProgressBar';
import { BackLink } from '@/components/common/BackLink';
import { TermTooltip } from '@/components/common/TermTooltip';
import { races } from '@/data/races';
import { useBetStore } from '@/store/useBetStore';

const DIFFICULTY_LABEL: Record<string, string> = {
  easy: 'かんたん',
  normal: 'ふつう',
};

const DIFFICULTY_BADGE_CLASS: Record<string, string> = {
  easy: 'bg-green-100 text-green-700',
  normal: 'bg-yellow-100 text-yellow-700',
};

const SURFACE_LABEL: Record<string, string> = {
  turf: '芝',
  dirt: 'ダート',
};

export const RaceListPage = () => {
  const clearBetSelection = useBetStore((state) => state.clearBetSelection);

  useEffect(() => {
    clearBetSelection();
  }, [clearBetSelection]);

  return (
  <div className="min-h-screen flex flex-col">
    <Header />
    <StepProgressBar current={1} />
    <main className="flex-1 p-4">
      <BackLink to="/">ホームに戻る</BackLink>
      <h1 className="font-bold text-slate-800 mt-2 mb-1">レースを選ぼう</h1>
      <p className="text-xs text-slate-500 mb-3">
        <TermTooltip
          term="馬場（ばば）"
          description="レースを行うコースの種類です。芝は天然芝、ダートは砂のコースで、得意な馬や走破タイムが変わります。"
        />
        の違いも見ながら、挑戦したいレースを選んでみましょう。
      </p>
      <ul className="space-y-2">
        {races.map((race) => (
          <li key={race.id}>
            <Link
              to={`/races/${race.id}`}
              className="block border border-slate-200 rounded-lg p-3 hover:border-green-400"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-medium text-slate-800">{race.name}</span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full ${DIFFICULTY_BADGE_CLASS[race.difficulty]}`}
                >
                  {DIFFICULTY_LABEL[race.difficulty]}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                {SURFACE_LABEL[race.surface]} {race.distance}m・{race.venue}
              </p>
              <p className="text-xs text-slate-400 mt-1 line-clamp-2">{race.highlights}</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  </div>
  );
};
