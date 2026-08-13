import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: 'light' | 'dark' | 'ghost';
  className?: string;
  ariaLabel?: string;
};

export function Button({ children, href = '#', variant = 'light', className, ariaLabel }: ButtonProps) {
  return (
    <Link
      aria-label={ariaLabel}
      className={cn(
        'group inline-flex min-h-12 items-center justify-center gap-3 border px-6 text-[11px] font-medium uppercase tracking-[.22em] transition duration-500 ease-luxury focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pearl',
        variant === 'light' &&
          'border-pearl bg-pearl text-ink hover:border-pearl hover:bg-transparent hover:text-pearl',
        variant === 'dark' &&
          'border-ink bg-ink text-pearl hover:border-ink hover:bg-transparent hover:text-ink',
        variant === 'ghost' &&
          'border-black/20 bg-transparent text-pearl hover:border-pearl hover:bg-pearl hover:text-ink',
        className
      )}
      href={href}
    >
      <span>{children}</span>
      <ArrowUpRight className="h-3.5 w-3.5 transition duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}
