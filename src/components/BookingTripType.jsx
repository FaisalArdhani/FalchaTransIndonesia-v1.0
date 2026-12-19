import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import {
  MOTION_DURATION,
  MOTION_EASE,
} from '../lib/motion.js';

const OPTIONS = [
  {
    value: 'Dalam kota',
    description: 'Pemakaian di dalam wilayah kota',
  },
  {
    value: 'Luar kota',
    description: 'Perjalanan ke luar kota atau antarkota',
  },
];

export function BookingTripType({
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
  const optionRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(
    Math.max(0, OPTIONS.findIndex((option) => option.value === value)),
  );

  useEffect(() => {
    if (open) {
      window.requestAnimationFrame(() =>
        optionRefs.current[activeIndex]?.focus(),
      );
    }
  }, [activeIndex, open]);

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

  const closeDropdown = () => {
    onOpenChange(false);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  };

  const selectOption = (index) => {
    onChange(OPTIONS[index].value);
    closeDropdown();
  };

  const handleTriggerKeyDown = (event) => {
    if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
      event.preventDefault();
      onOpenChange(true);
      setActiveIndex(
        event.key === 'ArrowUp'
          ? OPTIONS.length - 1
          : Math.max(0, OPTIONS.findIndex((option) => option.value === value)),
      );
    } else if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      closeDropdown();
    }
  };

  const handleOptionKeyDown = (event, index) => {
    let nextIndex = index;

    switch (event.key) {
      case 'ArrowDown':
        nextIndex = (index + 1) % OPTIONS.length;
        break;
      case 'ArrowUp':
        nextIndex = (index - 1 + OPTIONS.length) % OPTIONS.length;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = OPTIONS.length - 1;
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        selectOption(index);
        return;
      case 'Escape':
        event.preventDefault();
        event.stopPropagation();
        closeDropdown();
        return;
      default:
        return;
    }

    event.preventDefault();
    setActiveIndex(nextIndex);
    optionRefs.current[nextIndex]?.focus();
  };

  const selectedOption = OPTIONS.find((option) => option.value === value);

  return (
    <div className="booking-trip" ref={containerRef}>
      <button
        ref={triggerRef}
        type="button"
        className={`booking-control ${error ? 'has-error' : ''}`}
        data-booking-field="tripType"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-describedby={error ? 'booking-trip-error' : undefined}
        onMouseDown={(event) => event.preventDefault()}
        onClick={() => onOpenChange(!open)}
        onKeyDown={handleTriggerKeyDown}
        onBlur={onBlur}
      >
        <span className="booking-control__icon" aria-hidden="true">⌁</span>
        <span>
          {selectedOption ? (
            <>
              <strong>{selectedOption.value}</strong>
              <small>{selectedOption.description}</small>
            </>
          ) : (
            'Pilih jenis perjalanan'
          )}
        </span>
        <span aria-hidden="true">⌄</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="booking-trip__popover"
            role="listbox"
            aria-label="Jenis perjalanan"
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
            {OPTIONS.map((option, index) => (
              <button
                ref={(element) => {
                  optionRefs.current[index] = element;
                }}
                key={option.value}
                type="button"
                role="option"
                aria-selected={value === option.value}
                tabIndex={activeIndex === index ? 0 : -1}
                onFocus={() => setActiveIndex(index)}
                onClick={() => selectOption(index)}
                onKeyDown={(event) =>
                  handleOptionKeyDown(event, index)
                }
              >
                <span>
                  <strong>{option.value}</strong>
                  <small>{option.description}</small>
                </span>
                {value === option.value && <span aria-hidden="true">✓</span>}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <p id="booking-trip-error" className="booking-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
