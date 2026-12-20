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
    // "layout" dihapus dari container: menganimasikan ukuran grid lewat transform skala
    // membuat isi kartu (foto) bisa bergeser di HP saat tinggi layar/gambar berubah.
    <motion.div
      className="car-grid"
      variants={cardContainerVariants}
      initial="hidden"
      animate="visible"
    >
      <AnimatePresence mode="popLayout">
        {cars.map((car) => (
          // layout="position": hanya perpindahan posisi (saat filter berubah) yang
          // dianimasikan, bukan ukuran. Kelas car-grid__item dipakai CSS agar kartu
          // mengisi tinggi penuh baris sehingga tombol bisa sejajar.
          <motion.div
            layout="position"
            className="car-grid__item"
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
