import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import {
  addDays,
  addMonths,
  formatLocalDate,
  getCalendarDays,
  isPastDate,
  parseLocalISO,
  startOfMonth,
  toLocalISO,
} from '../utils/date.js';
import {
  MOTION_DURATION,
  MOTION_EASE,
} from '../lib/motion.js';

const WEEK_DAYS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

export function BookingDatePicker({
  value,
  error,
  open,
  onOpenChange,
  onChange,
  onBlur,
}) {
  const reduceMotion = useReducedMotion();
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const dayRefs = useRef([]);
  const today = new Date();
  const selectedDate = parseLocalISO(value);
  const [viewMonth, setViewMonth] = useState(
    startOfMonth(selectedDate ?? today),
  );
  const [focusedISO, setFocusedISO] = useState(
    value || toLocalISO(today),
  );

  const monthKey = `${viewMonth.getFullYear()}-${viewMonth.getMonth()}`;
  const days = getCalendarDays(viewMonth);
  const currentMonth = startOfMonth(today);
  const canPrevious =
    viewMonth.getFullYear() > currentMonth.getFullYear() ||
    (viewMonth.getFullYear() === currentMonth.getFullYear() &&
      viewMonth.getMonth() > currentMonth.getMonth());

  useEffect(() => {
    if (open) {
      const target = parseLocalISO(focusedISO) ?? today;
      const index = days.findIndex(
        (date) => toLocalISO(date) === toLocalISO(target),
      );
      window.requestAnimationFrame(() =>
        dayRefs.current[index]?.focus(),
      );
    }
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;

    const handleOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        onOpenChange(false);
      }
    };

    document.addEventListener('pointerdown', handleOutside);
    return () => document.removeEventListener('pointerdown', handleOutside);
  }, [open, onOpenChange]);

  const closeCalendar = () => {
    onOpenChange(false);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  };

  const selectDate = (date) => {
    if (isPastDate(date, today)) return;
    onChange(toLocalISO(date));
    closeCalendar();
  };

  const moveFocus = (date) => {
    const iso = toLocalISO(date);
    setFocusedISO(iso);
    if (
      date.getMonth() !== viewMonth.getMonth() ||
      date.getFullYear() !== viewMonth.getFullYear()
    ) {
      setViewMonth(startOfMonth(date));
    }
    window.requestAnimationFrame(() => {
      const index = getCalendarDays(startOfMonth(date)).findIndex(
        (item) => toLocalISO(item) === iso,
      );
      dayRefs.current[index]?.focus();
    });
  };

  const handleDayKeyDown = (event, date) => {
    let nextDate = date;

    switch (event.key) {
      case 'ArrowLeft':
        nextDate = addDays(date, -1);
        break;
      case 'ArrowRight':
        nextDate = addDays(date, 1);
        break;
      case 'ArrowUp':
        nextDate = addDays(date, -7);
        break;
      case 'ArrowDown':
        nextDate = addDays(date, 7);
        break;
      case 'PageUp':
        nextDate = addMonths(date, -1);
        break;
      case 'PageDown':
        nextDate = addMonths(date, 1);
        break;
      case 'Home': {
        const mondayOffset = (date.getDay() + 6) % 7;
        nextDate = addDays(date, -mondayOffset);
        break;
      }
      case 'End': {
        const mondayOffset = (date.getDay() + 6) % 7;
        nextDate = addDays(date, 6 - mondayOffset);
        break;
      }
      case 'Enter':
      case ' ':
        event.preventDefault();
        selectDate(date);
        return;
      case 'Escape':
        event.preventDefault();
        event.stopPropagation();
        closeCalendar();
        return;
      default:
        return;
    }

    event.preventDefault();
    if (!isPastDate(nextDate, today)) {
      moveFocus(nextDate);
    }
  };

  const changeMonth = (amount) => {
    const next = addMonths(viewMonth, amount);
    if (
      next.getFullYear() < currentMonth.getFullYear() ||
      (next.getFullYear() === currentMonth.getFullYear() &&
        next.getMonth() < currentMonth.getMonth())
    ) {
      return;
    }
    setViewMonth(next);
  };

  const monthLabel = new Intl.DateTimeFormat('id-ID', {
    month: 'long',
    year: 'numeric',
  }).format(viewMonth);

  return (
    <div className="booking-date" ref={containerRef}>
      <button
        ref={triggerRef}
        type="button"
        className={`booking-control ${error ? 'has-error' : ''}`}
        data-booking-field="date"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-describedby={error ? 'booking-date-error' : undefined}
        onMouseDown={(event) => event.preventDefault()}
        onClick={() => onOpenChange(!open)}
        onBlur={onBlur}
      >
        <span aria-hidden="true">▦</span>
        <span>{value ? formatLocalDate(value) : 'Pilih tanggal'}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="booking-date__backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reduceMotion
                ? MOTION_DURATION.reducedFade
                : MOTION_DURATION.datePicker,
            }}
            onPointerDown={(event) => {
              if (event.target === event.currentTarget) closeCalendar();
            }}
          >
            <motion.section
              className="booking-calendar"
              role="dialog"
              aria-label="Pilih tanggal keberangkatan"
              initial={
                reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }
              }
              transition={{
                duration: reduceMotion
                  ? MOTION_DURATION.reducedFade
                  : MOTION_DURATION.datePicker,
                ease: MOTION_EASE,
              }}
            >
              <div className="booking-calendar__header">
                <button
                  type="button"
                  aria-label="Bulan sebelumnya"
                  disabled={!canPrevious}
                  onClick={() => changeMonth(-1)}
                >
                  ‹
                </button>
                <strong>{monthLabel}</strong>
                <button
                  type="button"
                  aria-label="Bulan berikutnya"
                  onClick={() => changeMonth(1)}
                >
                  ›
                </button>
              </div>

              <div className="booking-calendar__weekdays" aria-hidden="true">
                {WEEK_DAYS.map((day) => <span key={day}>{day}</span>)}
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={monthKey}
                  className="booking-calendar__grid"
                  role="grid"
                  initial={
                    reduceMotion ? { opacity: 0 } : { opacity: 0, x: 12 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    reduceMotion ? { opacity: 0 } : { opacity: 0, x: -12 }
                  }
                  transition={{
                    duration: reduceMotion
                      ? MOTION_DURATION.reducedFade
                      : MOTION_DURATION.dateMonth,
                    ease: MOTION_EASE,
                  }}
                >
                  {days.map((date, index) => {
                    const iso = toLocalISO(date);
                    const outside = date.getMonth() !== viewMonth.getMonth();
                    const disabled = isPastDate(date, today);
                    const selected = value === iso;
                    const isToday = iso === toLocalISO(today);

                    return (
                      <button
                        ref={(element) => {
                          dayRefs.current[index] = element;
                        }}
                        key={iso}
                        type="button"
                        role="gridcell"
                        aria-label={formatLocalDate(iso)}
                        aria-selected={selected}
                        aria-disabled={disabled}
                        disabled={disabled}
                        tabIndex={focusedISO === iso ? 0 : -1}
                        className={[
                          outside ? 'is-outside' : '',
                          selected ? 'is-selected' : '',
                          isToday ? 'is-today' : '',
                        ].join(' ')}
                        onFocus={() => setFocusedISO(iso)}
                        onClick={() => selectDate(date)}
                        onKeyDown={(event) => handleDayKeyDown(event, date)}
                      >
                        {date.getDate()}
                      </button>
                    );
                  })}
                </motion.div>
              </AnimatePresence>

              <div className="booking-calendar__shortcuts">
                <button
                  type="button"
                  onClick={() => selectDate(today)}
                >
                  Hari ini
                </button>
                <button
                  type="button"
                  onClick={() => selectDate(addDays(today, 1))}
                >
                  Besok
                </button>
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <p id="booking-date-error" className="booking-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
