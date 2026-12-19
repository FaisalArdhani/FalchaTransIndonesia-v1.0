export const MOTION_EASE = [0.22, 1, 0.36, 1];

export const MOTION_DURATION = {
  hero: 0.8,
  heroVisual: 1.1,
  pageIn: 0.5,
  pageOut: 0.3,
  reveal: 0.8,
  card: 0.35,
  modalIn: 0.4,
  modalOut: 0.3,
  datePicker: 0.25,
  dateMonth: 0.3,
  search: 0.3,
  reducedFade: 0.4,
};

export const heroItemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATION.hero,
      ease: MOTION_EASE,
    },
  },
};

export const heroContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.06,
    },
  },
};

export const heroVisualVariants = {
  hidden: { opacity: 0, x: 60, scale: 0.94 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: MOTION_DURATION.heroVisual,
      delay: 0.3,
      ease: MOTION_EASE,
    },
  },
};

export const reducedHeroItemVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: MOTION_DURATION.reducedFade },
  },
};

export const reducedHeroContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.06,
    },
  },
};

export const reducedHeroVisualVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: MOTION_DURATION.reducedFade,
      delay: 0.3,
    },
  },
};

export const cardContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATION.card,
      ease: MOTION_EASE,
    },
  },
  exit: {
    opacity: 0,
    transition: { duration: MOTION_DURATION.card },
  },
};

export const reducedCardVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: MOTION_DURATION.reducedFade },
  },
  exit: {
    opacity: 0,
    transition: { duration: MOTION_DURATION.reducedFade },
  },
};

export const pageVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATION.pageIn,
      ease: MOTION_EASE,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: {
      duration: MOTION_DURATION.pageOut,
      ease: MOTION_EASE,
    },
  },
};

export const reducedPageVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: MOTION_DURATION.reducedFade },
  },
  exit: {
    opacity: 0,
    transition: { duration: MOTION_DURATION.reducedFade },
  },
};
