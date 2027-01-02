import { CircleCheck, CircleX } from 'lucide-react';

/** Right or not, said in words with an icon, never by colour alone. */
export function Verdict({ good, children }: { good: boolean; children: string }) {
  const Icon = good ? CircleCheck : CircleX;
  return (
    <span
      className={`inline-flex items-start gap-1.5 text-sm font-medium ${good ? 'text-fern' : 'text-ember'}`}
    >
      <Icon size={16} aria-hidden="true" className="mt-1 shrink-0" />
      {children}
    </span>
  );
}
