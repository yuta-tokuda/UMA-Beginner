import { useParams } from 'react-router-dom';
import { Header } from '@/components/common/Header';
import { StepProgressBar } from '@/components/common/StepProgressBar';
import { getRaceById } from '@/data/races';

export const RaceDetailPage = () => {
  const { raceId } = useParams<{ raceId: string }>();
  const race = raceId ? getRaceById(raceId) : undefined;

  if (!race) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header balance={10000} />
        <main className="flex-1 p-4">
          <p className="text-sm text-slate-600">レースが見つかりませんでした。</p>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header balance={10000} />
      <StepProgressBar current={2} />
      <main className="flex-1 p-4">
        <h1 className="font-bold text-slate-900">{race.name}</h1>
        <p className="text-xs text-slate-500 mb-3">
          {race.surface === 'turf' ? '芝' : 'ダート'} {race.distance}m｜{race.venue}
        </p>
        <p className="text-sm text-slate-600 leading-relaxed mb-4">{race.description}</p>
        <div className="border border-slate-100 rounded-lg overflow-hidden">
          <div className="bg-slate-50 px-2 py-1 flex text-xs font-medium text-slate-500">
            <span className="w-8">馬番</span>
            <span className="flex-1">馬名</span>
            <span className="w-16 text-right">オッズ</span>
          </div>
          {race.horses.map((horse) => (
            <div key={horse.id} className="px-2 py-1 flex text-xs border-t border-slate-100">
              <span className="w-8 text-slate-500">{horse.number}</span>
              <span className="flex-1 text-slate-800">{horse.name}</span>
              <span className="w-16 text-right text-slate-700 font-mono">
                {horse.tanshoOdds.toFixed(1)}
              </span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};
