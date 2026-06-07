'use client';

import { cn } from '@/lib/utils';

type Props = {
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
};

// FIX 6 — increased to 15px, brand blue color, clearly readable
export function SectionEyebrow({ children, className, dark = false }: Props) {
  return (
    <div
      className={cn(
        'section-eyebrow inline-flex items-center gap-2 font-medium uppercase tracking-[0.1em] mb-5',
        dark ? 'text-[var(--brand-blue-soft)]' : 'text-[var(--brand-blue)]',
        className
      )}
    >
      <span>★</span>
      {children}
    </div>
  );
}
