import type { ReactNode } from 'react';
import { CircleAlert, CircleCheck, Info } from 'lucide-react';
import { Button } from './Button.js';

type Tone = 'error' | 'info' | 'success';
const tones: Record<Tone, { line: string; icon: ReactNode }> = {
  error: { line: 'border-ember', icon: <CircleAlert size={20} className="text-ember" /> },
  info: { line: 'border-edge', icon: <Info size={20} className="text-beam" /> },
  success: { line: 'border-fern', icon: <CircleCheck size={20} className="text-fern" /> },
};

export function Notice({
  tone = 'info',
  title,
  children,
  actions,
}: {
  tone?: Tone;
  title?: string;
  children?: ReactNode;
  actions?: ReactNode;
}) {
  const t = tones[tone];
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={`flex gap-3 rounded-md border ${t.line} bg-slate px-4 py-3 text-sm`}
    >
      <span aria-hidden="true" className="mt-0.5 shrink-0">
        {t.icon}
      </span>
      <div className="min-w-0 flex-1">
        {title && <p className="font-medium">{title}</p>}
        {children && <div className={title ? 'mt-0.5 text-mist' : ''}>{children}</div>}
        {actions && <div className="mt-3 flex flex-wrap gap-2">{actions}</div>}
      </div>
    </div>
  );
}

/** A failed request, with a way forward. Pass `onRetry` only when retrying can help. */
export function ErrorNotice({
  error,
  onRetry,
  title,
  extraActions,
}: {
  error: { message: string; requestId?: string };
  onRetry?: () => void;
  title?: string;
  extraActions?: ReactNode;
}) {
  return (
    <Notice
      tone="error"
      title={title}
      actions={
        (onRetry || extraActions) && (
          <>
            {onRetry && (
              <Button size="sm" variant="secondary" onClick={onRetry}>
                Try again
              </Button>
            )}
            {extraActions}
          </>
        )
      }
    >
      {error.message}
      {error.requestId && (
        <span className="block text-xs text-mist">Reference {error.requestId.slice(0, 8)}</span>
      )}
    </Notice>
  );
}

/** Rings that widen while the AI works. Say what is happening in `children`. */
export function Working({ children }: { children: ReactNode }) {
  return (
    <div role="status" className="flex items-center gap-3 text-sm text-mist">
      <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
        {[4, 8, 12].map((r, i) => (
          <circle
            key={r}
            cx="16"
            cy="16"
            r={r}
            fill="none"
            stroke="var(--color-beam)"
            strokeWidth="1.5"
            style={{ animation: `pulse-ring 1.5s ${i * 220}ms ease-in-out infinite` }}
          />
        ))}
      </svg>
      <span>{children}</span>
    </div>
  );
}

export function EmptyState({
  title,
  children,
  action,
}: {
  title: string;
  children?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="measure py-8">
      <p className="text-lg font-medium">{title}</p>
      {children && <div className="mt-1 text-mist">{children}</div>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
