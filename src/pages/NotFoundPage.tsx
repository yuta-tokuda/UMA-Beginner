import { Link } from 'react-router-dom';
import { Header } from '@/components/common/Header';

export const NotFoundPage = () => (
  <div className="min-h-screen flex flex-col">
    <Header balance={10000} />
    <main className="flex-1 flex flex-col items-center justify-center gap-3 p-6 text-center">
      <p className="text-4xl">🏇</p>
      <p className="text-sm text-slate-600">お探しのページが見つかりませんでした。</p>
      <Link to="/" className="text-sm text-green-600 underline">
        ホームに戻る
      </Link>
    </main>
  </div>
);
