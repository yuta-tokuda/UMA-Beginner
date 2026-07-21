import { clampStatValue } from '@/lib/clampStatValue';
import type { FiveScale } from '@/types';

type StatGaugeProps = {
  label: string;
  value: FiveScale;
  /** inline: レース詳細の横並び / row: 馬選択カード内の整列 */
  variant?: 'inline' | 'row';
};

export const StatGauge = ({ label, value, variant = 'inline' }: StatGaugeProps) => {
  const safeValue = clampStatValue(value);
  const dots = (
    <span aria-label={`${label} ${safeValue} / 5`} className="tracking-tighter">
      <span aria-hidden="true" className="text-green-500">
        {'●'.repeat(safeValue)}
      </span>
      <span aria-hidden="true" className="text-slate-200">
        {'●'.repeat(5 - safeValue)}
      </span>
    </span>
  );

  if (variant === 'row') {
    return (
      <div className="flex items-center gap-1 text-[10px]">
        <span className="w-12 text-slate-400 shrink-0" aria-hidden="true">
          {label}
        </span>
        {dots}
      </div>
    );
  }

  return (
    <span className="inline-flex items-center gap-0.5">
      <span className="text-slate-400" aria-hidden="true">
        {label}
      </span>
      {dots}
    </span>
  );
};
