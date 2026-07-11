interface Props {
  balance: number;
}

export const Header = ({ balance }: Props) => (
  <header className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
    <span className="font-bold text-slate-900">🏇 ウマビギナー</span>
    <span className="text-sm text-slate-600">💰 ¥{balance.toLocaleString()}</span>
  </header>
);
