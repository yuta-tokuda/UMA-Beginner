import React from 'react';

interface Props {
  current: number;
  total?: number;
}

export const StepProgressBar = ({ current, total = 5 }: Props) => (
  <div className="bg-white border-b border-slate-100 px-4 py-3">
    <div className="flex items-center">
      {Array.from({ length: total }).map((_, i) => (
        <React.Fragment key={i}>
          <div
            className={[
              'w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold',
              i < current ? 'bg-green-500 text-white' : 'bg-slate-200 text-slate-400',
            ].join(' ')}
          >
            {i + 1}
          </div>
          {i < total - 1 && (
            <div
              className={[
                'flex-1 h-px',
                i < current - 1 ? 'bg-green-400' : 'bg-slate-200',
              ].join(' ')}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  </div>
);
