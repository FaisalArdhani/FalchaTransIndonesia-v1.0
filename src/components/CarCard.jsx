import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { CarImage } from './CarImage.jsx';
import { formatRupiah } from '../utils/format.js';
import { buildWaLink } from '../utils/whatsapp.js';
import { WhatsAppIcon } from './WhatsAppIcon.jsx';
import {
  MOTION_DURATION,
  MOTION_EASE,
} from '../lib/motion.js';
import { useBooking } from '../context/BookingContext.jsx';

export function CarCard({ car, onDetail }) {
  const { openBooking } = useBooking();
  const reduceMotion = useReducedMotion();
  const rotateXValue = useMotionValue(0);
  const rotateYValue = useMotionValue(0);
  const rotateX = useSpring(rotateXValue, { stiffness: 240, damping: 24 });
  const rotateY = useSpring(rotateYValue, { stiffness: 240, damping: 24 });

  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType === 'touch') return;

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

  return (
    <motion.article
      className="car-card"
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
      }}
      whileHover={reduceMotion ? undefined : { y: -6 }}
      transition={{
        duration: MOTION_DURATION.card,
        ease: MOTION_EASE,
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      <div className="car-card__media">
        <CarImage
          className="car-card__image"
          src={car.image}
          alt={`${car.brand} ${car.model}`}
          fallbackLabel={`${car.brand} ${car.model}`}
        />
        <span className="car-card__chip">{car.category}</span>
      </div>
      <div className="car-card__body">
        <h3>{car.brand} {car.model}</h3>
        <p className="car-card__price">
          {formatRupiah(car.price)} <span>/ hari · Dalam kota</span>
        </p>
        <div className="car-card__actions">
          <a
            className="button button--whatsapp"
            href={buildWaLink(car)}
            onClick={(event) => {
              event.preventDefault();
              openBooking(car, event.currentTarget);
            }}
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
