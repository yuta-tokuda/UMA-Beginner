import React from 'react';

interface Props {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'outline';
  type?: 'button' | 'submit';
  className?: string;
  'aria-describedby'?: string;
}

export const PrimaryButton = ({
  children,
  onClick,
  disabled = false,
  variant = 'primary',
  type = 'button',
  className = '',
  'aria-describedby': ariaDescribedby,
}: Props) => (
  <button
    type={type}
    onClick={onClick}
    disabled={disabled}
    aria-describedby={ariaDescribedby}
    className={[
      'w-full rounded-xl font-medium py-[14px] transition-colors',
      variant === 'primary'
        ? 'bg-green-500 text-white hover:bg-green-600'
        : 'bg-white border border-slate-300 text-slate-700',
      disabled ? 'opacity-50 cursor-not-allowed' : '',
      className,
    ]
      .filter(Boolean)
      .join(' ')}
  >
    {children}
  </button>
);
