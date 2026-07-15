import { Link } from 'react-router-dom';
import { Header } from '@/components/common/Header';
import { StepProgressBar } from '@/components/common/StepProgressBar';
import { races } from '@/data/races';

const DIFFICULTY_LABEL: Record<string, string> = {
  easy: 'かんたん',
  normal: 'ふつう',
};

export const RaceListPage = () => (
  <div className="min-h-screen flex flex-col">
    <Header balance={10000} />
    <StepProgressBar current={1} />
    <main className="flex-1 p-4">
      <h1 className="font-bold text-slate-800 mb-3">レースを選ぼう</h1>
      <ul className="space-y-2">
        {races.map((race) => (
          <li key={race.id}>
            <Link
              to={`/races/${race.id}`}
              className="block border border-slate-200 rounded-lg p-3 hover:border-green-400"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-medium text-slate-800">{race.name}</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700">
                  {DIFFICULTY_LABEL[race.difficulty]}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                {race.surface === 'turf' ? '芝' : 'ダート'} {race.distance}m・{race.venue}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  </div>
);
