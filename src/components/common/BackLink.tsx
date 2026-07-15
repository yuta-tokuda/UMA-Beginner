import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface Props {
  to: string;
  children: ReactNode;
}

export const BackLink = ({ to, children }: Props) => (
  <Link
    to={to}
    className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-green-600"
  >
    <span aria-hidden="true">←</span>
    {children}
  </Link>
);
