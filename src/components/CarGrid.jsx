import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'motion/react';
import { CarCard } from './CarCard.jsx';
import {
  cardContainerVariants,
  cardVariants,
  reducedCardVariants,
} from '../lib/motion.js';

export function CarGrid({ cars, onDetail }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      layout
      className="car-grid"
      variants={cardContainerVariants}
      initial="hidden"
      animate="visible"
    >
      <AnimatePresence mode="popLayout">
        {cars.map((car) => (
          <motion.div
            layout
            key={car.id}
            variants={reduceMotion ? reducedCardVariants : cardVariants}
          >
            <CarCard car={car} onDetail={onDetail} />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
