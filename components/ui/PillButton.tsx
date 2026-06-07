'use client';

import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

type Props = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  variant?: 'dark' | 'blue' | 'white';
  type?: 'button' | 'submit';
  disabled?: boolean;
};

export function PillButton({
  children,
  href,
  onClick,
  className,
  variant = 'dark',
  type = 'button',
  disabled = false,
}: Props) {
  const base =
    'inline-flex items-center gap-3 rounded-full font-display font-medium text-[0.9375rem] transition-all duration-300 select-none';

  const variants = {
    dark: 'bg-[var(--ink-primary)] text-white hover:bg-[#1a1a1a]',
    blue: 'bg-[var(--brand-blue)] text-white hover:bg-[var(--brand-blue-glow)]',
    white: 'bg-white text-[var(--ink-primary)] hover:bg-[var(--bg-primary)]',
  };

  const content = (
    <>
      <span className="px-6 py-3.5">{children}</span>
      <span
        className={cn(
          'flex h-11 w-11 items-center justify-center rounded-full mr-1 transition-transform duration-300 group-hover:translate-x-0.5',
          variant === 'dark' ? 'bg-white text-[var(--ink-primary)]' : variant === 'blue' ? 'bg-white/20 text-white' : 'bg-[var(--ink-primary)] text-white'
        )}
      >
        <ArrowRight size={16} strokeWidth={2.5} />
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={cn(base, variants[variant], 'group', className)}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(base, variants[variant], 'group disabled:opacity-50 disabled:cursor-not-allowed', className)}
    >
      {content}
    </button>
  );
}
