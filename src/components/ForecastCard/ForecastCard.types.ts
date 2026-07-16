import type { ReactNode } from 'react';

export interface ForecastCardProps {
  children: ReactNode;
  className: string;
  eyebrow: string;
  headingId: string;
  meta?: string;
  title: string;
}
