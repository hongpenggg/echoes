import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router';

type Variant = 'primary' | 'secondary' | 'quiet' | 'danger';
type Size = 'md' | 'sm';

const base =
  'inline-flex items-center justify-center gap-2 rounded-md text-center font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50';
const variants: Record<Variant, string> = {
  primary: 'bg-signal text-white hover:not-disabled:bg-signal-deep',
  secondary: 'border border-edge text-chalk hover:not-disabled:bg-rise',
  quiet: 'text-beam hover:not-disabled:bg-rise',
  danger: 'border border-ember text-ember hover:not-disabled:bg-ember/10',
};
const sizes: Record<Size, string> = {
  md: 'min-h-11 px-5 py-2 text-sm',
  sm: 'min-h-11 px-3 py-1.5 text-sm sm:min-h-9',
};

interface Common {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  className = '',
  children,
  type = 'button',
  busy,
  disabled,
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement> & { busy?: boolean }) {
  return (
    <button
      type={type}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || busy}
      aria-busy={busy || undefined}
      {...rest}
    >
      {icon}
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  icon,
  className = '',
  children,
  ...rest
}: Common & LinkProps) {
  return (
    <Link className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...rest}>
      {icon}
      {children}
    </Link>
  );
}

/** Square icon-only button. `label` is its accessible name and tooltip. */
export function IconButton({
  label,
  children,
  className = '',
  ...rest
}: { label: string; children: ReactNode } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`inline-flex size-11 items-center justify-center rounded-md text-mist transition-colors hover:not-disabled:bg-rise hover:not-disabled:text-chalk disabled:opacity-40 ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
