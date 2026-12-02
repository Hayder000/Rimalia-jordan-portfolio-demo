import {
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type RefObject
} from 'react';

export interface CustomSelectOption<T extends string = string> {
  value: T;
  label: string;
  hint?: string;
}

interface CustomSelectProps<T extends string> {
  id?: string;
  labelId?: string;
  value: T;
  options: readonly CustomSelectOption<T>[];
  onChange: (value: T) => void;
  invalid?: boolean;
  describedBy?: string;
  triggerRef?: RefObject<HTMLButtonElement | null>;
  className?: string;
}

export function CustomSelect<T extends string>({
  id,
  labelId,
  value,
  options,
  onChange,
  invalid = false,
  describedBy,
  triggerRef,
  className = ''
}: CustomSelectProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const generatedId = useId();
  const controlId = id ?? `${generatedId}-select`;
  const listboxId = `${controlId}-listbox`;

  const containerRef = useRef<HTMLDivElement>(null);
  const internalButtonRef = useRef<HTMLButtonElement>(null);
  const resolvedButtonRef = triggerRef ?? internalButtonRef;
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const selectedIndex = Math.max(
    0,
    options.findIndex((option) => option.value === value)
  );
  const selectedOption = options[selectedIndex] ?? options[0];

  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
        resolvedButtonRef.current?.focus();
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, resolvedButtonRef]);

  function openMenu(focusIndex?: number) {
    setIsOpen(true);
    const targetIdx = focusIndex ?? selectedIndex;
    requestAnimationFrame(() => {
      const targetOption = optionRefs.current[targetIdx];
      targetOption?.focus();
      targetOption?.scrollIntoView({ block: 'nearest' });
    });
  }

  function selectOption(nextValue: T) {
    onChange(nextValue);
    setIsOpen(false);
    resolvedButtonRef.current?.focus();
  }

  function handleTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      openMenu(Math.min(options.length - 1, selectedIndex));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      openMenu(Math.max(0, selectedIndex));
    } else if (event.key === 'Home') {
      event.preventDefault();
      openMenu(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      openMenu(options.length - 1);
    }
  }

  function handleOptionKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const next = (index + 1) % options.length;
      optionRefs.current[next]?.focus();
      optionRefs.current[next]?.scrollIntoView({ block: 'nearest' });
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const prev = (index - 1 + options.length) % options.length;
      optionRefs.current[prev]?.focus();
      optionRefs.current[prev]?.scrollIntoView({ block: 'nearest' });
    } else if (event.key === 'Home') {
      event.preventDefault();
      optionRefs.current[0]?.focus();
      optionRefs.current[0]?.scrollIntoView({ block: 'nearest' });
    } else if (event.key === 'End') {
      event.preventDefault();
      const last = options.length - 1;
      optionRefs.current[last]?.focus();
      optionRefs.current[last]?.scrollIntoView({ block: 'nearest' });
    } else if (event.key === 'Tab') {
      setIsOpen(false);
    }
  }

  function handleContainerBlur(event: FocusEvent<HTMLDivElement>) {
    if (!event.relatedTarget || !containerRef.current?.contains(event.relatedTarget as Node)) {
      setIsOpen(false);
    }
  }

  return (
    <div
      ref={containerRef}
      onBlur={handleContainerBlur}
      className={`relative max-w-full min-w-0 ${isOpen ? 'z-40' : 'z-10'} ${className}`}
    >
      <button
        ref={resolvedButtonRef}
        id={controlId}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-labelledby={labelId ? `${labelId} ${controlId}` : undefined}
        data-invalid={invalid ? 'true' : undefined}
        aria-describedby={describedBy}
        onClick={() => (isOpen ? setIsOpen(false) : openMenu())}
        onKeyDown={handleTriggerKeyDown}
        className={`bg-chalk text-obsidian flex min-h-12 w-full max-w-full min-w-0 items-center justify-between gap-2.5 overflow-hidden rounded-lg border px-3.5 py-2.5 text-start text-base font-medium transition-[border-color,box-shadow,background-color] duration-200 focus:outline-none sm:text-sm ${
          invalid
            ? 'border-red-700 ring-2 ring-red-700/25'
            : isOpen
              ? 'border-ochre ring-ochre/20 ring-2'
              : 'border-obsidian/25 hover:border-ochre/60 focus-visible:border-ochre focus-visible:ring-ochre/25 focus-visible:ring-2'
        }`}
      >
        <span className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-2 gap-y-1 sm:flex-nowrap">
          <span className="max-w-full min-w-0 truncate font-semibold">{selectedOption?.label}</span>
          {selectedOption?.hint && (
            <span className="bg-ochre/12 text-ochre max-w-full shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-normal tabular-nums sm:whitespace-nowrap">
              {selectedOption.hint}
            </span>
          )}
        </span>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={`text-ink-muted shrink-0 transition-transform duration-250 ease-out ${
            isOpen ? 'text-ochre rotate-180' : ''
          }`}
        >
          <path
            d="m6 9 6 6 6-6"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <div
        id={listboxId}
        role="listbox"
        aria-labelledby={labelId ?? controlId}
        aria-hidden={!isOpen}
        className={`border-obsidian/20 bg-chalk absolute inset-x-0 top-[calc(100%+0.4rem)] max-h-72 max-w-full origin-top overflow-x-hidden overflow-y-auto overscroll-contain rounded-xl border p-1.5 shadow-[0_22px_50px_-14px_rgba(26,19,16,0.28)] transition-[opacity,transform,visibility] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen
            ? 'visible translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none invisible -translate-y-2 scale-[0.98] opacity-0'
        }`}
      >
        {options.map((option, index) => {
          const selected = option.value === value;
          return (
            <button
              key={option.value}
              ref={(el) => {
                optionRefs.current[index] = el;
              }}
              type="button"
              role="option"
              aria-selected={selected}
              tabIndex={isOpen ? 0 : -1}
              onClick={() => selectOption(option.value)}
              onKeyDown={(e) => handleOptionKeyDown(e, index)}
              className={`focus-visible:ring-ochre/40 flex min-h-[42px] w-full min-w-0 flex-wrap items-center justify-between gap-x-2.5 gap-y-1 rounded-lg px-3 py-2 text-start text-sm transition-[background-color,color] duration-150 focus:outline-none focus-visible:ring-2 sm:flex-nowrap ${
                selected ? 'bg-ochre/12 text-ochre font-semibold' : 'text-obsidian hover:bg-dune'
              }`}
            >
              <span className="flex min-w-0 flex-1 items-center gap-2">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className={`shrink-0 transition-opacity duration-150 ${
                    selected ? 'text-ochre opacity-100' : 'opacity-0'
                  }`}
                >
                  <path
                    d="m5 12 5 5 9-9"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="min-w-0 sm:truncate">{option.label}</span>
              </span>
              {option.hint && (
                <span
                  className={`max-w-full shrink-0 text-xs font-semibold tabular-nums ${
                    selected ? 'text-ochre' : 'text-ink-muted'
                  }`}
                >
                  {option.hint}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
