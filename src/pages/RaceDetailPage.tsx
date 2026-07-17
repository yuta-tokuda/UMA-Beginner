import { useNavigate, useParams } from 'react-router-dom';
import { Header } from '@/components/common/Header';
import { StepProgressBar } from '@/components/common/StepProgressBar';
import { BackLink } from '@/components/common/BackLink';
import { PrimaryButton } from '@/components/common/PrimaryButton';
import { TermTooltip } from '@/components/common/TermTooltip';
import { getRaceById } from '@/data/races';
import { useBetStore } from '@/store/useBetStore';
import type { FiveScale, Surface } from '@/types';

const SURFACE_LABEL: Record<Surface, string> = {
  turf: '芝',
  dirt: 'ダート',
};

const StatGauge = ({ label, value }: { label: string; value: FiveScale }) => (
  <span className="inline-flex items-center gap-0.5">
    <span className="text-slate-400">{label}</span>
    <span aria-label={`${value} / 5`} className="tracking-tighter">
      <span aria-hidden="true" className="text-green-500">
        {'●'.repeat(value)}
      </span>
      <span aria-hidden="true" className="text-slate-200">
        {'●'.repeat(5 - value)}
      </span>
    </span>
  </span>
);

export const RaceDetailPage = () => {
  const navigate = useNavigate();
  const { raceId } = useParams<{ raceId: string }>();
  const race = raceId ? getRaceById(raceId) : undefined;
  const setSelectedRaceId = useBetStore((state) => state.setSelectedRaceId);

  if (!race) {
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

  return (
    <div className="min-h-screen flex flex-col">
      <Header balance={10000} />
      <StepProgressBar current={2} />
      <main className="flex-1 p-4">
        <BackLink to="/races">レース一覧に戻る</BackLink>
        <h1 className="font-bold text-slate-900 mt-2">{race.name}</h1>
        <p className="text-xs text-slate-500 mb-3">
          {SURFACE_LABEL[race.surface]} {race.distance}m｜{race.venue}
        </p>
        <p className="text-sm text-slate-600 leading-relaxed mb-3">{race.description}</p>
        <div className="bg-green-50 rounded-lg p-3 mb-4">
          <p className="text-xs font-medium text-green-700 mb-1">見どころ</p>
          <p className="text-xs text-green-800 leading-relaxed">{race.highlights}</p>
        </div>
        <div className="border border-slate-100 rounded-lg overflow-hidden mb-4">
          <div className="bg-slate-50 px-2 py-1 flex items-center text-xs font-medium text-slate-500">
            <span className="w-8">馬番</span>
            <span className="flex-1">馬名</span>
            <span className="w-14 text-right">
              <TermTooltip
                term="単勝"
                description="単勝は、1着になる馬を当てる買い方です。単勝オッズは、その馬が1着になったときに100円がいくらになって戻ってくるかの倍率です。数字が小さいほど人気の馬です。"
              />
            </span>
            <span className="w-14 text-right">
              <TermTooltip
                term="複勝"
                description="複勝は、3着以内に入れば当たりになる買い方です。単勝より当てやすく、複勝オッズは単勝より低めになる傾向があります。"
              />
            </span>
          </div>
          {race.horses.map((horse) => (
            <div key={horse.id} className="px-2 py-1.5 text-xs border-t border-slate-100">
              <div className="flex items-center">
                <span className="w-8 text-slate-500">{horse.number}</span>
                <span className="flex-1 text-slate-800 font-medium">{horse.name}</span>
                <span className="w-14 text-right text-slate-700 font-mono">
                  {horse.tanshoOdds.toFixed(1)}
                </span>
                <span className="w-14 text-right text-slate-700 font-mono">
                  {horse.fukushoOdds.toFixed(1)}
                </span>
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-0.5 pl-8 mt-1 text-[10px]">
                <StatGauge label="スピード" value={horse.stats.speed} />
                <StatGauge label="スタミナ" value={horse.stats.stamina} />
                <StatGauge label="パワー" value={horse.stats.power} />
              </div>
            </div>
          ))}
        </div>
        <PrimaryButton
          aria-describedby="next-step-note"
          onClick={() => {
            if (!raceId) return;
            setSelectedRaceId(raceId);
            navigate(`/races/${raceId}/bet/type`);
          }}
        >
          買い方を決める →
        </PrimaryButton>
        <p id="next-step-note" className="text-xs text-slate-400 text-center mt-2">
          次の画面で「単勝」「複勝」「ワイド」から選べます。
        </p>
      </main>
    </div>
  );
};
