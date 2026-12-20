import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock.js';
import { useFocusTrap } from '../hooks/useFocusTrap.js';
import { formatPassengerCapacity, formatRupiah } from '../utils/format.js';
import { buildWaLink } from '../utils/whatsapp.js';
import { CarImage } from './CarImage.jsx';
import { WhatsAppIcon } from './WhatsAppIcon.jsx';
import {
  MOTION_DURATION,
  MOTION_EASE,
} from '../lib/motion.js';

export function CarModal({ car, onClose, returnFocusRef }) {
  const reduceMotion = useReducedMotion();
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useBodyScrollLock(Boolean(car));
  useFocusTrap(dialogRef, Boolean(car));

  useEffect(() => {
    if (!car) return undefined;
    closeRef.current?.focus();

    const handleEscape = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
      returnFocusRef.current?.focus();
    };
  }, [car, onClose, returnFocusRef]);

  if (!car) return null;

  return (
    <motion.div
      className="modal-backdrop"
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: {
          duration: reduceMotion
            ? MOTION_DURATION.reducedFade
            : MOTION_DURATION.modalOut,
          ease: MOTION_EASE,
        },
      }}
      transition={{
        duration: reduceMotion
          ? MOTION_DURATION.reducedFade
          : MOTION_DURATION.modalIn,
        ease: MOTION_EASE,
      }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.section
        ref={dialogRef}
        className="car-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="car-modal-title"
        tabIndex="-1"
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{
          opacity: 0,
          y: reduceMotion ? 0 : 24,
          transition: {
            duration: reduceMotion
              ? MOTION_DURATION.reducedFade
              : MOTION_DURATION.modalOut,
            ease: MOTION_EASE,
          },
        }}
        transition={{
          duration: reduceMotion
            ? MOTION_DURATION.reducedFade
            : MOTION_DURATION.modalIn,
          ease: MOTION_EASE,
        }}
      >
        <button
          ref={closeRef}
          className="car-modal__close"
          type="button"
          aria-label="Tutup detail mobil"
          onClick={onClose}
        >
          ×
        </button>
        <CarImage
          className="car-modal__image"
          src={car.image}
          alt={`${car.brand} ${car.model}`}
          lazy={false}
          fallbackLabel={`${car.brand} ${car.model}`}
        />
        <div className="car-modal__content">
          <p className="car-modal__category">{car.category}</p>
          <h2 id="car-modal-title">{car.brand} {car.model}</h2>
          <p className="car-modal__price">{formatRupiah(car.price)} / hari</p>
          <p className="car-modal__price-note">
            Tarif Unit + Driver untuk area Jabodetabek.
          </p>
          <table>
            <tbody>
              <tr><th>Unit mobil</th><td>Termasuk</td></tr>
              <tr><th>Driver</th><td>Termasuk</td></tr>
              <tr><th>Bahan bakar</th><td>{car.specs.fuel}</td></tr>
              <tr><th>Penumpang</th><td>{formatPassengerCapacity(car.specs.seats)}</td></tr>
              <tr><th>Bagasi</th><td>{car.specs.luggage}</td></tr>
              <tr><th>Fasilitas</th><td>{car.specs.features.join(', ')}</td></tr>
            </tbody>
          </table>
          <a
            className="button button--whatsapp"
            href={buildWaLink(car)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            Pesan
          </a>
        </div>
      </motion.section>
    </motion.div>
  );
}
