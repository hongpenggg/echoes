import { useId, useRef, type KeyboardEvent, type ReactNode } from 'react';

export interface TabItem<T extends string> {
  id: T;
  label: string;
  content: ReactNode;
}

/** Tabs with arrow-key movement. Only the active panel is rendered. */
export function Tabs<T extends string>({
  label,
  items,
  active,
  onChange,
}: {
  label: string;
  items: ReadonlyArray<TabItem<T>>;
  active: T;
  onChange: (id: T) => void;
}) {
  const base = useId();
  const refs = useRef(new Map<T, HTMLButtonElement>());
  const index = items.findIndex((i) => i.id === active);

  const onKeyDown = (e: KeyboardEvent) => {
    const to = {
      ArrowRight: (index + 1) % items.length,
      ArrowLeft: (index - 1 + items.length) % items.length,
      Home: 0,
      End: items.length - 1,
    }[e.key];
    const next = to === undefined ? undefined : items[to];
    if (!next) return;
    e.preventDefault();
    onChange(next.id);
    refs.current.get(next.id)?.focus();
  };

  return (
    <>
      <div
        role="tablist"
        aria-label={label}
        className="flex gap-1 overflow-x-auto border-b border-line"
      >
        {items.map((item) => (
          <button
            key={item.id}
            ref={(el) => {
              if (el) refs.current.set(item.id, el);
              else refs.current.delete(item.id);
            }}
            type="button"
            role="tab"
            id={`${base}-${item.id}-tab`}
            aria-selected={item.id === active}
            aria-controls={`${base}-${item.id}`}
            tabIndex={item.id === active ? 0 : -1}
            onClick={() => onChange(item.id)}
            onKeyDown={onKeyDown}
            className="-mb-px min-h-11 border-b-2 border-transparent px-2.5 text-sm whitespace-nowrap text-mist transition-colors hover:text-chalk focus-visible:-outline-offset-2 aria-selected:border-beam aria-selected:text-chalk"
          >
            {item.label}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={`${base}-${active}`}
        aria-labelledby={`${base}-${active}-tab`}
        tabIndex={0}
        className="pt-5"
      >
        {items[index]?.content}
      </div>
    </>
  );
}
