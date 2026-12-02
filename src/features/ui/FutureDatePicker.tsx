import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FocusEvent,
  type RefObject
} from 'react';
import type { Locale } from '../../i18n/ui';

export interface DateParts {
  year: number;
  monthIndex: number;
  day: number;
  iso: string;
}

const ISO_DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const FUTURE_YEAR_SPAN = 5;

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

export function formatIsoDate(year: number, monthIndex: number, day: number): string {
  return `${year}-${padTwo(monthIndex + 1)}-${padTwo(day)}`;
}

export function parseIsoDate(value: string): DateParts | null {
  const match = ISO_DATE_RE.exec(value.trim());
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const probe = new Date(year, month - 1, day);

  if (probe.getFullYear() !== year || probe.getMonth() !== month - 1 || probe.getDate() !== day) {
    return null;
  }

  return {
    year,
    monthIndex: month - 1,
    day,
    iso: formatIsoDate(year, month - 1, day)
  };
}

export function getTomorrowParts(): DateParts {
  const now = new Date();
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  return {
    year: tomorrow.getFullYear(),
    monthIndex: tomorrow.getMonth(),
    day: tomorrow.getDate(),
    iso: formatIsoDate(tomorrow.getFullYear(), tomorrow.getMonth(), tomorrow.getDate())
  };
}

export function isValidFutureDate(value: string): boolean {
  const parsed = parseIsoDate(value);
  if (!parsed) return false;
  return parsed.iso >= getTomorrowParts().iso;
}

function formatDisplayDate(value: string, locale: Locale): string {
  const parsed = parseIsoDate(value);
  if (!parsed) return '';

  const utcDate = new Date(Date.UTC(parsed.year, parsed.monthIndex, parsed.day));
  const intlLocale = locale === 'ar' ? 'ar-JO' : 'en-GB';
  return new Intl.DateTimeFormat(intlLocale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
    numberingSystem: 'latn'
  }).format(utcDate);
}

interface FutureDatePickerProps {
  id?: string;
  labelId?: string;
  locale: Locale;
  value: string;
  onChange: (nextIso: string) => void;
  placeholder: string;
  prevMonthLabel: string;
  nextMonthLabel: string;
  clearLabel: string;
  yearLabel: string;
  monthLabel: string;
  invalid?: boolean;
  describedBy?: string;
  triggerRef?: RefObject<HTMLButtonElement | null>;
  className?: string;
}

type PanelMode = 'days' | 'months' | 'years';

interface DayCell {
  iso: string;
  day: number;
  inCurrentMonth: boolean;
  isPast: boolean;
  ariaLabel: string;
}

export function FutureDatePicker({
  id,
  labelId,
  locale,
  value,
  onChange,
  placeholder,
  prevMonthLabel,
  nextMonthLabel,
  clearLabel,
  yearLabel,
  monthLabel,
  invalid = false,
  describedBy,
  triggerRef,
  className = ''
}: FutureDatePickerProps) {
  const generatedId = useId();
  const controlId = id ?? `${generatedId}-date`;
  const popoverId = `${controlId}-calendar`;

  const containerRef = useRef<HTMLDivElement>(null);
  const internalTriggerRef = useRef<HTMLButtonElement>(null);
  const resolvedTriggerRef = triggerRef ?? internalTriggerRef;
  const monthToggleRef = useRef<HTMLButtonElement>(null);
  const yearToggleRef = useRef<HTMLButtonElement>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [panelMode, setPanelMode] = useState<PanelMode>('days');
  const [minParts, setMinParts] = useState<DateParts | null>(null);
  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(0);

  const intlLocale = locale === 'ar' ? 'ar-JO' : 'en-GB';

  useEffect(() => {
    const tomorrow = getTomorrowParts();
    setMinParts(tomorrow);

    const initialParsed = parseIsoDate(value);
    if (initialParsed && initialParsed.iso >= tomorrow.iso) {
      setViewYear(initialParsed.year);
      setViewMonth(initialParsed.monthIndex);
    } else {
      setViewYear(tomorrow.year);
      setViewMonth(tomorrow.monthIndex);
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setPanelMode('days');
      }
    }

    function handleKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === 'Escape') {
        if (panelMode !== 'days') {
          setPanelMode('days');
          monthToggleRef.current?.focus();
          return;
        }
        setIsOpen(false);
        resolvedTriggerRef.current?.focus();
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, panelMode, resolvedTriggerRef]);

  const monthNames = useMemo(() => {
    const formatter = new Intl.DateTimeFormat(intlLocale, {
      month: 'long',
      timeZone: 'UTC',
      numberingSystem: 'latn'
    });
    return Array.from({ length: 12 }, (_, idx) =>
      formatter.format(new Date(Date.UTC(2026, idx, 1)))
    );
  }, [intlLocale]);

  const weekdayHeaders = useMemo(() => {
    const labelFormatter = new Intl.DateTimeFormat(intlLocale, {
      weekday: locale === 'ar' ? 'narrow' : 'short',
      timeZone: 'UTC'
    });
    const fullFormatter = new Intl.DateTimeFormat(intlLocale, {
      weekday: 'long',
      timeZone: 'UTC'
    });
    return Array.from({ length: 7 }, (_, idx) => {
      const sample = new Date(Date.UTC(2025, 0, 5 + idx));
      return {
        short: labelFormatter.format(sample),
        full: fullFormatter.format(sample)
      };
    });
  }, [intlLocale, locale]);

  const selectableYears = useMemo(() => {
    const startYear = minParts?.year ?? viewYear;
    return Array.from({ length: FUTURE_YEAR_SPAN + 1 }, (_, idx) => startYear + idx);
  }, [minParts, viewYear]);

  const dayCells = useMemo<DayCell[]>(() => {
    if (!minParts) return [];
    const firstWeekday = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const prevMonthDays = new Date(viewYear, viewMonth, 0).getDate();
    const totalCells = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;

    const labelFormatter = new Intl.DateTimeFormat(intlLocale, {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC',
      numberingSystem: 'latn'
    });

    const cells: DayCell[] = [];
    for (let idx = 0; idx < totalCells; idx += 1) {
      let cellYear = viewYear;
      let cellMonth = viewMonth;
      let cellDay = idx - firstWeekday + 1;
      let inCurrentMonth = true;

      if (cellDay < 1) {
        inCurrentMonth = false;
        cellMonth = viewMonth - 1;
        if (cellMonth < 0) {
          cellMonth = 11;
          cellYear -= 1;
        }
        cellDay = prevMonthDays + cellDay;
      } else if (cellDay > daysInMonth) {
        inCurrentMonth = false;
        cellDay -= daysInMonth;
        cellMonth = viewMonth + 1;
        if (cellMonth > 11) {
          cellMonth = 0;
          cellYear += 1;
        }
      }

      const iso = formatIsoDate(cellYear, cellMonth, cellDay);
      const isPast = iso < minParts.iso;
      const ariaLabel = labelFormatter.format(new Date(Date.UTC(cellYear, cellMonth, cellDay)));
      cells.push({ iso, day: cellDay, inCurrentMonth, isPast, ariaLabel });
    }
    return cells;
  }, [intlLocale, minParts, viewMonth, viewYear]);

  const maxYear = selectableYears[selectableYears.length - 1] ?? viewYear;
  const canGoPrevMonth =
    minParts !== null &&
    (viewYear > minParts.year || (viewYear === minParts.year && viewMonth > minParts.monthIndex));
  const canGoNextMonth = viewYear < maxYear || viewMonth < 11;

  function openCalendar() {
    const tomorrow = getTomorrowParts();
    setMinParts(tomorrow);
    const parsed = parseIsoDate(value);
    if (parsed && parsed.iso >= tomorrow.iso) {
      setViewYear(parsed.year);
      setViewMonth(parsed.monthIndex);
    } else if (
      viewYear < tomorrow.year ||
      (viewYear === tomorrow.year && viewMonth < tomorrow.monthIndex)
    ) {
      setViewYear(tomorrow.year);
      setViewMonth(tomorrow.monthIndex);
    }
    setPanelMode('days');
    setIsOpen(true);
  }

  function shiftMonth(delta: number) {
    let nextMonth = viewMonth + delta;
    let nextYear = viewYear;
    if (nextMonth < 0) {
      nextMonth = 11;
      nextYear -= 1;
    } else if (nextMonth > 11) {
      nextMonth = 0;
      nextYear += 1;
    }

    if (
      minParts &&
      (nextYear < minParts.year || (nextYear === minParts.year && nextMonth < minParts.monthIndex))
    ) {
      return;
    }
    if (nextYear > maxYear) return;

    setViewYear(nextYear);
    setViewMonth(nextMonth);
  }

  function selectYear(nextYear: number) {
    setViewYear(nextYear);
    if (minParts && nextYear === minParts.year && viewMonth < minParts.monthIndex) {
      setViewMonth(minParts.monthIndex);
    }
    setPanelMode('days');
    requestAnimationFrame(() => monthToggleRef.current?.focus());
  }

  function selectMonth(nextMonthIndex: number) {
    if (minParts && viewYear === minParts.year && nextMonthIndex < minParts.monthIndex) {
      return;
    }
    setViewMonth(nextMonthIndex);
    setPanelMode('days');
    requestAnimationFrame(() => yearToggleRef.current?.focus());
  }

  function selectDay(cell: DayCell) {
    if (cell.isPast) return;
    onChange(cell.iso);
    setViewYear(Number(cell.iso.slice(0, 4)));
    setViewMonth(Number(cell.iso.slice(5, 7)) - 1);
    setPanelMode('days');
    setIsOpen(false);
    resolvedTriggerRef.current?.focus();
  }

  function handleContainerBlur(event: FocusEvent<HTMLDivElement>) {
    if (event.relatedTarget && !containerRef.current?.contains(event.relatedTarget as Node)) {
      setIsOpen(false);
      setPanelMode('days');
    }
  }

  const displayLabel = formatDisplayDate(value, locale);

  return (
    <div
      ref={containerRef}
      onBlur={handleContainerBlur}
      className={`relative max-w-full min-w-0 ${isOpen ? 'z-40' : 'z-10'} ${className}`}
    >
      <button
        ref={resolvedTriggerRef}
        id={controlId}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={popoverId}
        aria-labelledby={labelId ? `${labelId} ${controlId}` : undefined}
        data-invalid={invalid ? 'true' : undefined}
        aria-describedby={describedBy}
        onClick={() => (isOpen ? setIsOpen(false) : openCalendar())}
        className={`bg-chalk flex min-h-12 w-full max-w-full min-w-0 items-center justify-between gap-3 overflow-hidden rounded-lg border px-3.5 py-2.5 text-start text-base transition-[border-color,box-shadow,background-color] duration-200 focus:outline-none sm:text-sm ${
          invalid
            ? 'border-red-700 ring-2 ring-red-700/25'
            : isOpen
              ? 'border-ochre ring-ochre/20 ring-2'
              : 'border-obsidian/25 hover:border-ochre/60 focus-visible:border-ochre focus-visible:ring-ochre/25 focus-visible:ring-2'
        }`}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="text-ochre shrink-0"
          >
            <rect
              x="3"
              y="4"
              width="18"
              height="18"
              rx="3"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <path
              d="M16 2v4M8 2v4M3 10h18"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
          {displayLabel ? (
            <span className="text-obsidian truncate font-semibold">{displayLabel}</span>
          ) : (
            <span className="text-ink-muted truncate">{placeholder}</span>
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
        id={popoverId}
        role="dialog"
        aria-modal="false"
        aria-labelledby={labelId ?? controlId}
        aria-hidden={!isOpen}
        className={`border-obsidian/20 bg-chalk absolute start-0 top-[calc(100%+0.45rem)] w-full max-w-[calc(100vw-2rem)] origin-top rounded-xl border p-3.5 shadow-[0_24px_56px_-14px_rgba(26,19,16,0.3)] transition-[opacity,transform,visibility] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[21.5rem] ${
          isOpen
            ? 'visible translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none invisible -translate-y-2 scale-[0.98] opacity-0'
        }`}
      >
        <div className="flex items-center justify-between gap-2 pb-3">
          <button
            type="button"
            tabIndex={isOpen ? 0 : -1}
            disabled={!canGoPrevMonth}
            aria-label={prevMonthLabel}
            onClick={() => shiftMonth(-1)}
            className="border-obsidian/20 bg-dune/60 text-obsidian hover:border-ochre/50 hover:bg-sandstone inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors disabled:cursor-not-allowed disabled:opacity-35"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="rtl:rotate-180"
            >
              <path
                d="m15 18-6-6 6-6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5">
            <button
              ref={monthToggleRef}
              type="button"
              tabIndex={isOpen ? 0 : -1}
              aria-label={monthLabel}
              aria-pressed={panelMode === 'months'}
              onClick={() => setPanelMode((prev) => (prev === 'months' ? 'days' : 'months'))}
              className={`inline-flex min-h-[36px] max-w-[9.5rem] items-center gap-1 rounded-lg px-2.5 text-sm font-semibold transition-colors ${
                panelMode === 'months'
                  ? 'bg-ochre text-chalk'
                  : 'bg-dune text-obsidian hover:bg-sandstone'
              }`}
            >
              <span className="truncate">{monthNames[viewMonth]}</span>
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="shrink-0 opacity-75"
              >
                <path
                  d="m6 9 6 6 6-6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <button
              ref={yearToggleRef}
              type="button"
              tabIndex={isOpen ? 0 : -1}
              aria-label={yearLabel}
              aria-pressed={panelMode === 'years'}
              onClick={() => setPanelMode((prev) => (prev === 'years' ? 'days' : 'years'))}
              className={`inline-flex min-h-[36px] items-center gap-1 rounded-lg px-2.5 text-sm font-semibold tabular-nums transition-colors ${
                panelMode === 'years'
                  ? 'bg-ochre text-chalk'
                  : 'bg-dune text-obsidian hover:bg-sandstone'
              }`}
            >
              <span>{viewYear}</span>
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="shrink-0 opacity-75"
              >
                <path
                  d="m6 9 6 6 6-6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          <button
            type="button"
            tabIndex={isOpen ? 0 : -1}
            disabled={!canGoNextMonth}
            aria-label={nextMonthLabel}
            onClick={() => shiftMonth(1)}
            className="border-obsidian/20 bg-dune/60 text-obsidian hover:border-ochre/50 hover:bg-sandstone inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors disabled:cursor-not-allowed disabled:opacity-35"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="rtl:rotate-180"
            >
              <path
                d="m9 18 6-6-6-6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {panelMode === 'years' && (
          <div className="grid grid-cols-3 gap-2 py-2" data-testid="date-picker-years">
            {selectableYears.map((yr) => {
              const active = yr === viewYear;
              return (
                <button
                  key={yr}
                  type="button"
                  tabIndex={isOpen ? 0 : -1}
                  data-year={yr}
                  onClick={() => selectYear(yr)}
                  className={`min-h-[42px] rounded-lg text-sm font-semibold tabular-nums transition-colors ${
                    active
                      ? 'bg-ochre text-chalk'
                      : 'border-obsidian/15 bg-dune/50 text-obsidian hover:bg-sandstone border'
                  }`}
                >
                  {yr}
                </button>
              );
            })}
          </div>
        )}

        {panelMode === 'months' && (
          <div
            className={`grid gap-1.5 py-2 ${locale === 'ar' ? 'grid-cols-2' : 'grid-cols-3'}`}
            data-testid="date-picker-months"
          >
            {monthNames.map((name, idx) => {
              const disabled =
                minParts !== null && viewYear === minParts.year && idx < minParts.monthIndex;
              const active = idx === viewMonth;
              return (
                <button
                  key={name}
                  type="button"
                  tabIndex={isOpen && !disabled ? 0 : -1}
                  disabled={disabled}
                  data-month={idx}
                  onClick={() => selectMonth(idx)}
                  className={`min-h-[38px] rounded-lg px-2 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-ochre text-chalk'
                      : disabled
                        ? 'bg-dune/35 text-ink-muted/45 cursor-not-allowed line-through'
                        : 'border-obsidian/15 bg-dune/50 text-obsidian hover:bg-sandstone border'
                  }`}
                >
                  {name}
                </button>
              );
            })}
          </div>
        )}

        {panelMode === 'days' && (
          <div>
            <div className="grid grid-cols-7 gap-1 pb-1.5 text-center">
              {weekdayHeaders.map((dayHeader) => (
                <span
                  key={dayHeader.full}
                  title={dayHeader.full}
                  className="text-ink-muted text-[11px] font-semibold"
                >
                  {dayHeader.short}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1" data-testid="date-picker-days">
              {dayCells.map((cell) => {
                const isSelected = cell.iso === value;
                return (
                  <button
                    key={cell.iso}
                    type="button"
                    tabIndex={isOpen && !cell.isPast ? 0 : -1}
                    disabled={cell.isPast}
                    aria-label={cell.ariaLabel}
                    aria-pressed={isSelected}
                    data-date={cell.iso}
                    onClick={() => selectDay(cell)}
                    className={`flex h-9 w-full items-center justify-center rounded-lg text-xs font-semibold tabular-nums transition-[background-color,color] duration-150 ${
                      isSelected
                        ? 'bg-ochre text-chalk shadow-xs'
                        : cell.isPast
                          ? 'text-ink-muted/35 cursor-not-allowed line-through'
                          : cell.inCurrentMonth
                            ? 'text-obsidian hover:bg-dune hover:text-ochre'
                            : 'text-ink-muted hover:bg-dune/60'
                    }`}
                  >
                    {cell.day}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {value && (
          <div className="border-obsidian/12 mt-3 flex justify-end border-t pt-2.5">
            <button
              type="button"
              tabIndex={isOpen ? 0 : -1}
              onClick={() => {
                onChange('');
                setIsOpen(false);
                resolvedTriggerRef.current?.focus();
              }}
              className="text-ink-muted hover:bg-dune hover:text-ochre rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors"
            >
              {clearLabel}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
