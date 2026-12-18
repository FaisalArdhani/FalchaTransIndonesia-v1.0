import { AnimatePresence, motion } from 'motion/react';
import { CarCard } from './CarCard.jsx';

export function CarGrid({ cars, onDetail }) {
  return (
    <motion.div layout className="car-grid">
      <AnimatePresence mode="popLayout">
        {cars.map((car) => (
          <motion.div
            layout
            key={car.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <CarCard car={car} onDetail={onDetail} />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
