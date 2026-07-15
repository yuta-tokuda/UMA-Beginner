import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/common/Header';
import { PrimaryButton } from '@/components/common/PrimaryButton';

const LEARNING_POINTS = [
  {
    icon: '🎫',
    title: '馬券の種類',
    description: '単勝・複勝・ワイドの違いをやさしく解説します。',
  },
  {
    icon: '🐎',
    title: '馬の選び方',
    description: 'オッズや簡単な指標を見ながら選ぶコツがわかります。',
  },
  {
    icon: '💴',
    title: '払い戻しの仕組み',
    description: '当たったらいくら戻ってくるのかがすぐわかります。',
  },
];

export const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      <Header balance={10000} />
      <main className="flex-1 flex flex-col gap-6 px-5 py-8 max-w-md mx-auto w-full">
        <section className="flex flex-col items-center gap-3 text-center">
          <p className="text-5xl" aria-hidden="true">
            🏇
          </p>
          <h1 className="text-2xl font-bold text-slate-900">ウマビギナー</h1>
          <p className="text-base font-semibold text-slate-700 leading-snug">
            3分で馬券の買い方を体験できる！
          </p>
          <p className="text-sm text-slate-500 leading-relaxed">
            実際のお金は一切使いません。仮想所持金
            <span className="font-semibold text-green-600">¥10,000</span>
            で、気軽に馬券選びを練習できます。
          </p>
        </section>

        <section aria-labelledby="learning-points-heading" className="bg-slate-50 rounded-2xl p-4">
          <h2 id="learning-points-heading" className="text-sm font-bold text-slate-700 mb-3">
            この体験で学べること
          </h2>
          <ul className="space-y-2">
            {LEARNING_POINTS.map((point) => (
              <li
                key={point.title}
                className="flex items-start gap-3 bg-white rounded-xl p-3 border border-slate-100"
              >
                <span className="text-2xl" aria-hidden="true">
                  {point.icon}
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{point.title}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{point.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col items-center gap-3 text-center mt-auto">
          <p className="text-xs text-slate-500 leading-relaxed">
            失敗しても大丈夫。何度でもやり直せるので、安心して試してみてください。
          </p>
          <div className="w-full max-w-xs">
            <PrimaryButton onClick={() => navigate('/races')}>今すぐ体験する →</PrimaryButton>
          </div>
        </section>
      </main>
    </div>
  );
};
