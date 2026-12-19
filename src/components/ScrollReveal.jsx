import { motion, useReducedMotion } from 'motion/react';
import {
  MOTION_DURATION,
  MOTION_EASE,
} from '../lib/motion.js';

export function ScrollReveal({
  children,
  className,
  id,
  delay = 0,
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      className={className}
      initial={{ opacity: 0, y: reduceMotion ? 0 : 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: reduceMotion
          ? MOTION_DURATION.reducedFade
          : MOTION_DURATION.reveal,
        delay: reduceMotion ? 0 : delay,
        ease: MOTION_EASE,
      }}
    >
      {children}
    </motion.section>
  );
}
