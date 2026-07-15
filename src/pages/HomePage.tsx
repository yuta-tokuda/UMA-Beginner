import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/common/Header';
import { PrimaryButton } from '@/components/common/PrimaryButton';

export const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      <Header balance={10000} />
      <main className="flex-1 flex flex-col items-center justify-center gap-4 p-6 text-center">
        <p className="text-4xl">🏇</p>
        <h1 className="text-xl font-bold text-slate-900">ウマビギナー</h1>
        <p className="text-sm text-slate-500">3分で馬券の買い方を体験しよう！</p>
        <div className="w-full max-w-xs">
          <PrimaryButton onClick={() => navigate('/races')}>今すぐ体験する →</PrimaryButton>
        </div>
      </main>
    </div>
  );
};
