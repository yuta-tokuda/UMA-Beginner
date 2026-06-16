import React from 'react';

// ─── 共通ミニコンポーネント ───────────────────────────────────────────────────

const MiniStepBar = ({ current, total = 5 }: { current: number; total?: number }) => (
  <div className="flex items-center px-3 py-2 bg-white border-b border-slate-100">
    <div className="flex items-center flex-1">
      {Array.from({ length: total }).map((_, i) => (
        <React.Fragment key={i}>
          <div
            className={`w-4 h-4 rounded-full flex-shrink-0 flex items-center justify-center font-bold ${
              i < current ? 'bg-green-500 text-white' : 'bg-slate-200 text-slate-400'
            }`}
            style={{ fontSize: '7px' }}
          >
            {i + 1}
          </div>
          {i < total - 1 && (
            <div className={`flex-1 h-px ${i < current - 1 ? 'bg-green-400' : 'bg-slate-200'}`} />
          )}
        </React.Fragment>
      ))}
    </div>
  </div>
);

const MiniBtn = ({
  children,
  variant = 'primary',
}: {
  children: React.ReactNode;
  variant?: 'primary' | 'outline';
}) => (
  <button
    className={`w-full rounded-lg py-1.5 font-medium ${
      variant === 'primary'
        ? 'bg-green-500 text-white'
        : 'border border-slate-300 text-slate-600 bg-white'
    }`}
    style={{ fontSize: '9px' }}
  >
    {children}
  </button>
);

// ─── 画面1：ホーム ──────────────────────────────────────────────────────────

const HomeFrame = () => (
  <div className="flex flex-col h-full">
    <div className="flex-1 flex flex-col items-center justify-center p-3 gap-2">
      <div className="text-4xl">🏇</div>
      <div className="text-center">
        <p className="text-sm font-bold text-slate-900">ウマビギナー</p>
        <p className="text-slate-500 mt-0.5" style={{ fontSize: '9px' }}>
          3分で馬券の買い方を体験しよう！
        </p>
      </div>
      <div className="w-full space-y-1 mt-1">
        {['💡 馬券の種類がわかる', '🐎 馬の選び方がわかる', '💴 払い戻しの仕組みがわかる'].map(
          (item) => (
            <div
              key={item}
              className="bg-green-50 rounded-lg px-2 py-1 text-green-700"
              style={{ fontSize: '8px' }}
            >
              {item}
            </div>
          )
        )}
      </div>
      <div className="w-full mt-1">
        <MiniBtn>今すぐ体験する →</MiniBtn>
      </div>
    </div>
    <div className="px-3 py-1.5 border-t border-slate-100 flex justify-end">
      <span className="text-slate-500" style={{ fontSize: '8px' }}>
        💰 所持金 ¥10,000
      </span>
    </div>
  </div>
);

// ─── 画面2：レース選択 ─────────────────────────────────────────────────────

const RaceSelectFrame = () => (
  <div className="flex flex-col h-full">
    <MiniStepBar current={1} />
    <div className="flex-1 p-2 overflow-hidden">
      <p className="font-bold text-slate-800 mb-2" style={{ fontSize: '10px' }}>
        レースを選ぼう
      </p>
      <div className="space-y-1.5">
        {[
          {
            name: '🏆 日本ダービー',
            diff: 'かんたん',
            diffCls: 'bg-green-100 text-green-700',
            info: '芝 2400m・東京',
          },
          {
            name: '🌸 桜花賞',
            diff: 'ふつう',
            diffCls: 'bg-yellow-100 text-yellow-700',
            info: '芝 1600m・阪神',
          },
        ].map((race) => (
          <div key={race.name} className="border border-slate-200 rounded-lg p-1.5">
            <div className="flex items-center justify-between mb-0.5">
              <p className="font-medium text-slate-800" style={{ fontSize: '9px' }}>
                {race.name}
              </p>
              <span className={`px-1 py-0.5 rounded-full ${race.diffCls}`} style={{ fontSize: '7px' }}>
                {race.diff}
              </span>
            </div>
            <p className="text-slate-500 mb-1" style={{ fontSize: '8px' }}>
              {race.info}
            </p>
            <MiniBtn>選ぶ →</MiniBtn>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// ─── 画面3：レース詳細 ─────────────────────────────────────────────────────

const RaceDetailFrame = () => (
  <div className="flex flex-col h-full">
    <MiniStepBar current={2} />
    <div className="flex-1 p-2 flex flex-col overflow-hidden">
      <div className="mb-1.5">
        <p className="font-bold text-slate-900" style={{ fontSize: '10px' }}>
          🏆 日本ダービー
        </p>
        <p className="text-slate-500" style={{ fontSize: '8px' }}>
          芝 2400m｜東京競馬場
        </p>
      </div>
      <p className="text-slate-600 mb-2 leading-relaxed" style={{ fontSize: '8px' }}>
        3歳馬の頂点を決める大一番。実力馬がそろい、初心者でも楽しめる一戦です。
      </p>
      <div className="border border-slate-100 rounded-lg overflow-hidden mb-2 flex-1">
        <div className="bg-slate-50 px-1.5 py-0.5 flex font-medium text-slate-500" style={{ fontSize: '7px' }}>
          <span className="w-5">馬番</span>
          <span className="flex-1">馬名</span>
          <span className="w-10 text-right">オッズ</span>
        </div>
        {[
          { num: '①', name: 'ディープ', odds: '1.2' },
          { num: '②', name: 'サクラ', odds: '4.5' },
          { num: '③', name: 'ナリタ', odds: '8.0' },
        ].map((h) => (
          <div
            key={h.num}
            className="px-1.5 py-0.5 flex border-t border-slate-100"
            style={{ fontSize: '7px' }}
          >
            <span className="w-5 text-slate-500">{h.num}</span>
            <span className="flex-1 text-slate-800">{h.name}</span>
            <span className="w-10 text-right text-slate-700 font-mono">{h.odds}</span>
          </div>
        ))}
      </div>
      <MiniBtn>買い方を決める →</MiniBtn>
    </div>
  </div>
);

// ─── 画面4：買い方選択 ─────────────────────────────────────────────────────

const Stars = ({ count, total = 5 }: { count: number; total?: number }) => (
  <span>
    {Array.from({ length: total }).map((_, i) => (
      <span key={i} style={{ fontSize: '8px', color: i < count ? '#f59e0b' : '#e2e8f0' }}>
        ★
      </span>
    ))}
  </span>
);

const BetTypeFrame = () => (
  <div className="flex flex-col h-full">
    <MiniStepBar current={3} />
    <div className="flex-1 p-2 flex flex-col overflow-hidden">
      <p className="font-bold text-slate-800 mb-2" style={{ fontSize: '10px' }}>
        どの買い方にする？
      </p>
      <div className="space-y-1.5 flex-1">
        {[
          { type: '単勝', read: 'たんしょう', ease: 3, desc: '1頭を選ぶ', selected: false },
          { type: '複勝', read: 'ふくしょう', ease: 5, desc: '1頭を選ぶ', selected: true },
          { type: 'ワイド', read: 'ワイド', ease: 4, desc: '2頭を選ぶ', selected: false },
        ].map((bet) => (
          <div
            key={bet.type}
            className={`border rounded-lg p-1.5 ${bet.selected ? 'border-green-400 bg-green-50' : 'border-slate-200'}`}
          >
            <div className="flex items-center justify-between mb-0.5">
              <div>
                <span className="font-bold text-slate-900" style={{ fontSize: '9px' }}>
                  {bet.type}
                </span>
                <span className="text-slate-400 ml-1" style={{ fontSize: '7px' }}>
                  {bet.read}
                </span>
              </div>
              {bet.selected && <span className="text-green-500" style={{ fontSize: '9px' }}>✓</span>}
            </div>
            <div className="flex items-center gap-1 mb-0.5">
              <Stars count={bet.ease} />
              <span className="text-slate-400" style={{ fontSize: '7px' }}>当てやすさ</span>
            </div>
            <p className="text-slate-500" style={{ fontSize: '7px' }}>
              {bet.desc}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-2">
        <MiniBtn>次へ：馬を選ぶ →</MiniBtn>
      </div>
    </div>
  </div>
);

// ─── 画面5：馬選択 ────────────────────────────────────────────────────────

const HorseSelectFrame = () => (
  <div className="flex flex-col h-full">
    <MiniStepBar current={4} />
    <div className="flex-1 p-2 flex flex-col overflow-hidden">
      <p className="font-bold text-slate-900 mb-2" style={{ fontSize: '11px' }}>
        複勝：1頭選んでください
      </p>
      <div className="grid grid-cols-2 gap-1.5 flex-1">
        {[
          { num: '①', name: 'ディープ', odds: '1.2', selected: true },
          { num: '②', name: 'サクラ', odds: '4.5', selected: false },
          { num: '③', name: 'ナリタ', odds: '8.0', selected: false },
          { num: '④', name: 'マチカネ', odds: '15.0', selected: false },
        ].map((h) => (
          <div
            key={h.num}
            className={`border rounded-xl p-2 flex flex-col gap-0.5 ${h.selected ? 'border-green-400 bg-green-50' : 'border-slate-200'}`}
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-700" style={{ fontSize: '9px' }}>
                {h.num}{h.name}
              </span>
              {h.selected && <span className="text-green-500" style={{ fontSize: '9px' }}>✓</span>}
            </div>
            <p className="text-slate-500 font-mono mb-1" style={{ fontSize: '7px' }}>
              {h.odds}倍
            </p>
            <div className="space-y-0.5">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-1 bg-slate-100 rounded-full" />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2">
        <MiniBtn>確認する →</MiniBtn>
      </div>
    </div>
  </div>
);

// ─── 画面6：結果 ─────────────────────────────────────────────────────────

const ResultFrame = () => (
  <div className="flex flex-col h-full">
    <MiniStepBar current={5} />
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="bg-gradient-to-b from-yellow-300 to-yellow-400 p-3 text-center">
        <p className="text-2xl">🎉</p>
        <p className="font-bold text-yellow-900" style={{ fontSize: '11px' }}>
          当たり！
        </p>
        <p className="text-slate-500 mt-0.5" style={{ fontSize: '8px' }}>払い戻し</p>
        <p className="text-xl font-bold text-yellow-900">¥240</p>
        <p className="text-yellow-800 font-medium" style={{ fontSize: '9px' }}>
          収支 +¥140
        </p>
      </div>
      <div className="flex-1 p-2 flex flex-col justify-between">
        <div className="bg-slate-50 rounded-lg p-1.5 mb-2">
          <p className="font-medium text-slate-700 mb-0.5" style={{ fontSize: '8px' }}>
            なぜ当たった？
          </p>
          <p className="text-slate-600 leading-relaxed" style={{ fontSize: '7px' }}>
            ①ディープが3着以内に入着。複勝は上位3頭が対象なので的中です。
          </p>
        </div>
        <div className="space-y-1">
          <MiniBtn>もう一度</MiniBtn>
          <MiniBtn variant="outline">別のレースへ</MiniBtn>
        </div>
      </div>
    </div>
  </div>
);

// ─── メイン：デザイン概要ビュー ───────────────────────────────────────────

const FRAMES = [
  { title: 'ホーム', path: '/home', step: 0, component: <HomeFrame /> },
  { title: 'レース選択', path: '/races', step: 1, component: <RaceSelectFrame /> },
  { title: 'レース詳細', path: '/race/:id', step: 2, component: <RaceDetailFrame /> },
  { title: '買い方選択', path: '/bet-type', step: 3, component: <BetTypeFrame /> },
  { title: '馬選択', path: '/pick-horse', step: 4, component: <HorseSelectFrame /> },
  { title: '結果', path: '/result', step: 5, component: <ResultFrame /> },
];

export const DesignOverview = () => (
  <div className="min-h-screen p-8" style={{ backgroundColor: '#1e1e2e' }}>
    <div className="mb-8 text-center">
      <h1 className="text-white text-xl font-bold">🏇 ウマビギナー — デザイン概要</h1>
      <p className="text-slate-400 text-sm mt-1">全6画面のデザインモックアップ</p>
    </div>
    <div className="grid grid-cols-2 gap-8 max-w-lg mx-auto sm:grid-cols-3 sm:max-w-4xl">
      {FRAMES.map(({ title, path, step, component }) => (
        <div key={path} className="flex flex-col items-center gap-2">
          <div className="text-center">
            <p className="text-white text-xs font-medium">{title}</p>
            <p className="text-slate-400" style={{ fontSize: '10px' }}>
              {path} · {step}/5
            </p>
          </div>
          <div
            className="bg-white rounded-2xl overflow-hidden shadow-2xl"
            style={{ width: '192px', height: '384px' }}
          >
            {component}
          </div>
        </div>
      ))}
    </div>
  </div>
);
