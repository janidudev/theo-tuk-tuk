"use client";

import { useEffect, useId, useRef, useState } from "react";

type SelectOption = string | { value: string; label: string };

function normalize(opt: SelectOption) {
  return typeof opt === "string" ? { value: opt, label: opt } : opt;
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      className={open ? "fc-chev open" : "fc-chev"}
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg
      className="fc-icon"
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="4.5" width="18" height="16.5" rx="2.5" />
      <path d="M8 2.5v4M16 2.5v4M3 9.5h18" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      className="fc-check"
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

export function ThemedSelect({
  label,
  options,
  value,
  onChange,
  name,
  placeholder = "Choose an option",
  disabled,
}: {
  label: string;
  options: readonly SelectOption[];
  value: string;
  onChange: (value: string) => void;
  name?: string;
  placeholder?: string;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const labelId = useId();
  const listId = useId();
  const items = options.map(normalize);
  const activeIndex = items.findIndex((item) => item.value === value);
  const selected = activeIndex >= 0 ? items[activeIndex] : null;

  useEffect(() => {
    if (!open) return;
    function onPointerDown(e: MouseEvent) {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function moveBy(delta: number) {
    const start = activeIndex < 0 ? 0 : activeIndex;
    const next = (start + delta + items.length) % items.length;
    onChange(items[next].value);
  }

  return (
    <div className="fc-field" ref={root}>
      <span id={labelId} className="fc-label">
        {label}
      </span>
      {name && <input type="hidden" name={name} value={value} />}
      <button
        ref={trigger}
        type="button"
        disabled={disabled}
        className={open ? "fc-trigger open" : "fc-trigger"}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={labelId}
        aria-controls={open ? listId : undefined}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            if (!open) setOpen(true);
            else moveBy(1);
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            if (!open) setOpen(true);
            else moveBy(-1);
          } else if (e.key === "Enter" && open) {
            e.preventDefault();
            setOpen(false);
          }
        }}
      >
        <span className={selected ? "fc-value" : "fc-placeholder"}>
          {selected ? selected.label : placeholder}
        </span>
        <Chevron open={open} />
      </button>
      {open && (
        <ul
          id={listId}
          role="listbox"
          aria-labelledby={labelId}
          className="fc-menu"
        >
          {items.map((item) => {
            const isSelected = item.value === value;
            return (
              <li key={item.value} role="none">
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={isSelected ? "fc-option selected" : "fc-option"}
                  onClick={() => {
                    onChange(item.value);
                    setOpen(false);
                    trigger.current?.focus();
                  }}
                >
                  <span>{item.label}</span>
                  {isSelected && <CheckIcon />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function parseIso(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return { y, m: m - 1, d };
}

function toIso(y: number, m: number, d: number) {
  return `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

function formatReadable(iso: string) {
  const { y, m, d } = parseIso(iso);
  const dt = new Date(Date.UTC(y, m, d));
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(dt);
}

export function ThemedDatePicker({
  label,
  value,
  min,
  onChange,
  placeholder = "Select preferred date",
}: {
  label: string;
  value: string;
  min: string;
  onChange: (iso: string) => void;
  placeholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const base = parseIso(value || min);
  const [view, setView] = useState<{ y: number; m: number }>({
    y: base.y,
    m: base.m,
  });
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const labelId = useId();
  const minParts = parseIso(min);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(e: MouseEvent) {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function openCalendar() {
    const start = parseIso(value || min);
    setView({ y: start.y, m: start.m });
    setOpen((prev) => !prev);
  }

  function shiftMonth(delta: number) {
    setView((prev) => {
      const next = new Date(Date.UTC(prev.y, prev.m + delta, 1));
      return { y: next.getUTCFullYear(), m: next.getUTCMonth() };
    });
  }

  const canGoPrev =
    view.y > minParts.y || (view.y === minParts.y && view.m > minParts.m);

  const firstWeekday = new Date(Date.UTC(view.y, view.m, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(view.y, view.m + 1, 0)).getUTCDate();
  const prevMonthDays = new Date(Date.UTC(view.y, view.m, 0)).getUTCDate();

  const cells: { iso: string; day: number; outside: boolean; disabled: boolean }[] = [];
  for (let i = firstWeekday - 1; i >= 0; i--) {
    const dt = new Date(Date.UTC(view.y, view.m - 1, prevMonthDays - i));
    const iso = toIso(dt.getUTCFullYear(), dt.getUTCMonth(), dt.getUTCDate());
    cells.push({ iso, day: dt.getUTCDate(), outside: true, disabled: iso < min });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const iso = toIso(view.y, view.m, d);
    cells.push({ iso, day: d, outside: false, disabled: iso < min });
  }
  const trailing = (7 - (cells.length % 7)) % 7;
  for (let d = 1; d <= trailing; d++) {
    const dt = new Date(Date.UTC(view.y, view.m + 1, d));
    const iso = toIso(dt.getUTCFullYear(), dt.getUTCMonth(), dt.getUTCDate());
    cells.push({ iso, day: d, outside: true, disabled: iso < min });
  }

  return (
    <div className="fc-field" ref={root}>
      <span id={labelId} className="fc-label">
        {label}
      </span>
      <button
        ref={trigger}
        type="button"
        className={open ? "fc-trigger open" : "fc-trigger"}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-labelledby={labelId}
        onClick={openCalendar}
      >
        <span className={value ? "fc-value" : "fc-placeholder"}>
          {value ? formatReadable(value) : placeholder}
        </span>
        <CalendarIcon />
      </button>
      {open && (
        <div className="fc-cal" role="dialog" aria-label={label}>
          <div className="fc-cal-head">
            <span className="fc-cal-title">
              {MONTHS[view.m]} {view.y}
            </span>
            <div className="fc-cal-nav">
              <button
                type="button"
                className="fc-cal-arrow"
                aria-label="Previous month"
                disabled={!canGoPrev}
                onClick={() => shiftMonth(-1)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                className="fc-cal-arrow"
                aria-label="Next month"
                onClick={() => shiftMonth(1)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
          <div className="fc-cal-grid fc-cal-week" aria-hidden="true">
            {WEEKDAYS.map((w) => (
              <span key={w}>{w}</span>
            ))}
          </div>
          <div className="fc-cal-grid">
            {cells.map((cell) => {
              const isSelected = cell.iso === value;
              const isToday = cell.iso === min;
              const cls = [
                "fc-day",
                cell.outside && "outside",
                isToday && "today",
                isSelected && "selected",
              ]
                .filter(Boolean)
                .join(" ");
              return (
                <button
                  key={cell.iso}
                  type="button"
                  className={cls}
                  disabled={cell.disabled}
                  aria-pressed={isSelected}
                  onClick={() => {
                    onChange(cell.iso);
                    setOpen(false);
                    trigger.current?.focus();
                  }}
                >
                  {cell.day}
                </button>
              );
            })}
          </div>
          <div className="fc-cal-foot">
            <button
              type="button"
              className="fc-cal-link"
              onClick={() => {
                onChange("");
                setOpen(false);
                trigger.current?.focus();
              }}
            >
              Clear
            </button>
            <button
              type="button"
              className="fc-cal-today"
              onClick={() => {
                onChange(min);
                setOpen(false);
                trigger.current?.focus();
              }}
            >
              Today
            </button>
          </div>
        </div>
      )}
    </div>
  );
}