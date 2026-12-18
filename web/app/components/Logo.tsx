import { cx } from '~/lib/format';

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 20" className={cx('shrink-0 text-ink', className)} aria-hidden>
      <g fill="currentColor">
        <path d="M5 9h28v2H5z" />
        <circle cx="5" cy="10" r="3.5" />
        <circle cx="18" cy="10" r="3.5" />
      </g>
      <circle cx="32" cy="10" r="6" fill="var(--ember)" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cx('inline-flex items-center gap-2', className)}>
      <LogoMark className="h-5 w-10" />
      <span className="text-base font-semibold leading-none text-ink">Sampai Mana</span>
    </span>
  );
}
