import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { CarImage } from './CarImage.jsx';
import { formatPassengerCapacity, formatRupiah } from '../utils/format.js';
import { buildWaLink } from '../utils/whatsapp.js';
import { WhatsAppIcon } from './WhatsAppIcon.jsx';
import {
  MOTION_DURATION,
  MOTION_EASE,
} from '../lib/motion.js';

// Efek tilt/hover hanya untuk perangkat dengan mouse. Di layar sentuh efek ini
// dimatikan total supaya tidak ada transform 3D yang menetap setelah disentuh.
const canHover = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches;

export function CarCard({ car, onDetail }) {
  const reduceMotion = useReducedMotion();
  const tiltEnabled = !reduceMotion && canHover();
  const rotateXValue = useMotionValue(0);
  const rotateYValue = useMotionValue(0);
  const rotateX = useSpring(rotateXValue, { stiffness: 240, damping: 24 });
  const rotateY = useSpring(rotateYValue, { stiffness: 240, damping: 24 });

  const handlePointerMove = (event) => {
    if (event.pointerType !== 'mouse') return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    rotateXValue.set(y * -8);
    rotateYValue.set(x * 8);
  };

  const resetTilt = () => {
    rotateXValue.set(0);
    rotateYValue.set(0);
  };

  // Nama lengkap (untuk title/alt) tetap brand + model. Di kartu ditampilkan nama
  // pendek (car.short) dan keterangan varian/tahun (car.variant) di baris terpisah.
  const fullName = `${car.brand} ${car.model}`;
  const shortName = `${car.brand} ${car.short ?? car.model}`;

  return (
    <motion.article
      className="car-card"
      // Style 3D hanya dipasang untuk mouse; di HP tidak ada transform sama sekali.
      style={tiltEnabled ? { rotateX, rotateY, transformPerspective: 900 } : undefined}
      whileHover={tiltEnabled ? { y: -6 } : undefined}
      transition={{
        duration: MOTION_DURATION.card,
        ease: MOTION_EASE,
      }}
      onPointerMove={tiltEnabled ? handlePointerMove : undefined}
      onPointerLeave={tiltEnabled ? resetTilt : undefined}
    >
      <div className="car-card__media">
        <CarImage
          className="car-card__image"
          src={car.image}
          alt={fullName}
          fallbackLabel={shortName}
        />
        <span className="car-card__chip">{car.category}</span>
      </div>
      <div className="car-card__body">
        <div className="car-card__heading">
          <div className="car-card__identity">
            <h3 title={fullName}>{shortName}</h3>
            {car.variant ? <p className="car-card__variant">{car.variant}</p> : null}
          </div>
          <p className="car-card__price">
            {formatRupiah(car.price)} <span>/ hari | Unit + Driver</span>
          </p>
        </div>
        <ul className="car-card__specs" aria-label={`Spesifikasi ${fullName}`}>
          <li><span>Driver</span><strong>Termasuk</strong></li>
          <li><span>Penumpang</span><strong>{formatPassengerCapacity(car.specs.seats)}</strong></li>
          <li><span>Durasi</span><strong>12 jam</strong></li>
        </ul>
        <div className="car-card__actions">
          <a
            className="button button--whatsapp"
            href={buildWaLink(car)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            Pesan
          </a>
          <button
            className="button button--secondary"
            type="button"
            onClick={(event) => onDetail(car, event)}
          >
            Detail
          </button>
        </div>
      </div>
    </motion.article>
  );
}
