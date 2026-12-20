import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MAX_HISTORY } from '../config.js';
import { useDebounce } from '../hooks/useDebounce.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { searchCars } from '../utils/cars.js';
import { formatRupiah } from '../utils/format.js';
import { CarImage } from './CarImage.jsx';
import {
  MOTION_DURATION,
  MOTION_EASE,
} from '../lib/motion.js';

const EMPTY_HISTORY = [];
const STORAGE_KEY = 'falcha:riwayat-pencarian';

export function SearchPanel({ open, onClose, containerRef, onSelectCar }) {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const inputRef = useRef(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(-1);
  const [history, setHistory] = useLocalStorage(STORAGE_KEY, EMPTY_HISTORY);
  const debouncedQuery = useDebounce(query, 150);
  const results = searchCars(debouncedQuery).slice(0, 5);
  const historyItems = Array.isArray(history)
    ? history.filter(
        (item) =>
          item &&
          typeof item.query === 'string' &&
          item.query.trim().length > 0,
      )
    : [];

  useEffect(() => {
    if (!open) return undefined;
    inputRef.current?.focus();
    setActiveIndex(-1);

    const handleEscape = (event) => {
      if (event.key === 'Escape') onClose();
    };
    const handleOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.addEventListener('pointerdown', handleOutside);
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('pointerdown', handleOutside);
    };
  }, [containerRef, onClose, open]);

  useEffect(() => setActiveIndex(-1), [debouncedQuery]);

  const saveHistory = (value) => {
    const clean = value.trim();
    if (!clean) return;

    setHistory((current) => {
      const safe = Array.isArray(current) ? current : [];
      const next = [
        { query: clean, time: Date.now() },
        ...safe.filter(
          (item) =>
            item &&
            typeof item.query === 'string' &&
            item.query.toLowerCase() !== clean.toLowerCase(),
        ),
      ];
      return next.slice(0, MAX_HISTORY);
    });
  };

  const openAllResults = () => {
    const clean = query.trim();
    saveHistory(clean);
    onClose();
    navigate(clean ? `/katalog?cari=${encodeURIComponent(clean)}` : '/katalog');
  };

  const openCar = (car) => {
    saveHistory(`${car.brand} ${car.model}`);
    onClose();
    onSelectCar(car, containerRef.current?.querySelector('.navbar__search-button'));
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((current) =>
        results.length ? (current + 1) % results.length : -1,
      );
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((current) =>
        results.length
          ? (current <= 0 ? results.length - 1 : current - 1)
          : -1,
      );
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (activeIndex >= 0 && results[activeIndex]) {
        openCar(results[activeIndex]);
      } else {
        openAllResults();
      }
    }
  };

  const runHistory = (value) => {
    setQuery(value);
    inputRef.current?.focus();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.section
          className="search-panel"
          role="region"
          aria-label="Pencarian mobil"
          initial={reduceMotion ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{
            duration: reduceMotion
              ? MOTION_DURATION.reducedFade
              : MOTION_DURATION.search,
            ease: MOTION_EASE,
          }}
        >
          <div className="search-panel__top">
            <label htmlFor="navbar-search">Cari mobil</label>
            <button type="button" onClick={onClose} aria-label="Tutup pencarian">
              ×
            </button>
          </div>
          <input
            ref={inputRef}
            id="navbar-search"
            role="combobox"
            aria-expanded={Boolean(query.trim() && results.length)}
            aria-controls={
              query.trim() && results.length ? 'search-results' : undefined
            }
            aria-activedescendant={
              activeIndex >= 0 ? `search-option-${activeIndex}` : undefined
            }
            aria-autocomplete="list"
            autoComplete="off"
            value={query}
            placeholder="Cari merek, model, atau kategori"
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleKeyDown}
          />

          <p className="sr-only" aria-live="polite">
            {query
              ? `${results.length} mobil ditemukan`
              : `${historyItems.length} pencarian terakhir`}
          </p>

          {!query.trim() && historyItems.length > 0 && (
            <div className="search-history">
              <div className="search-history__heading">
                <p>Pencarian terakhir</p>
                <button
                  type="button"
                  onClick={() => setHistory([])}
                  aria-label="Hapus semua riwayat pencarian"
                >
                  Hapus semua
                </button>
              </div>
              {historyItems.map((item, index) => (
                <div className="search-history__item" key={`${item.time}-${index}`}>
                  <button type="button" onClick={() => runHistory(item.query)}>
                    {item.query}
                  </button>
                  <button
                    type="button"
                    aria-label={`Hapus ${item.query} dari riwayat`}
                    onClick={() =>
                      setHistory((current) =>
                        current.filter((_, itemIndex) => itemIndex !== index),
                      )
                    }
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}

          {query.trim() && results.length > 0 && (
            <div id="search-results" role="listbox" className="search-results">
              {results.map((car, index) => (
                <button
                  id={`search-option-${index}`}
                  role="option"
                  aria-selected={activeIndex === index}
                  type="button"
                  key={car.id}
                  onClick={() => openCar(car)}
                  onMouseEnter={() => setActiveIndex(index)}
                >
                  <CarImage src={car.image} alt="" />
                  <span>
                    <strong>{car.brand} {car.model}</strong>
                    <small>{car.category} · {formatRupiah(car.price)}</small>
                  </span>
                </button>
              ))}
            </div>
          )}

          {query.trim() && results.length === 0 && (
            <p className="search-empty">
              Tidak ada mobil untuk "{query}". Coba kata kunci lain atau{' '}
              <button type="button" onClick={() => navigate('/katalog')}>
                lihat semua mobil
              </button>
              .
            </p>
          )}

          {query.trim() && (
            <button
              type="button"
              className="search-panel__all"
              onClick={openAllResults}
            >
              Lihat semua hasil
            </button>
          )}

          <p className="search-panel__note">
            Riwayat hanya tersimpan di perangkat ini.
          </p>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
