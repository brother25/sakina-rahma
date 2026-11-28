import type { Variants } from 'framer-motion';

// ============================================
// VARIANTES DE BASE
// ============================================

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export const fadeOut: Variants = {
  visible: { opacity: 1 },
  hidden: {
    opacity: 0,
    transition: { duration: 0.4, ease: 'easeIn' },
  },
};

export const slideUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.19, 1, 0.22, 1] },
  },
};

export const slideDown: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.19, 1, 0.22, 1] },
  },
};

export const slideLeft: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.19, 1, 0.22, 1] },
  },
};

export const slideRight: Variants = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.19, 1, 0.22, 1] },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: [0.19, 1, 0.22, 1] },
  },
};

export const scaleOut: Variants = {
  visible: { opacity: 1, scale: 1 },
  hidden: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.3, ease: [0.19, 1, 0.22, 1] },
  },
};

// ============================================
// VARIANTES HERO SPÉCIFIQUES
// ============================================

export const heroTitle: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.19, 1, 0.22, 1] },
  },
};

export const heroSubtitle: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.19, 1, 0.22, 1], delay: 0.15 },
  },
};

export const heroCTA: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: [0.34, 1.56, 0.64, 1], delay: 0.3 },
  },
};

export const heroScrollIndicator: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut', delay: 0.8 },
  },
};

// ============================================
// STAGGER CONTAINERS
// ============================================

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

export const staggerContainerSlow: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

export const staggerContainerFast: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.19, 1, 0.22, 1] },
  },
};

export const staggerItemScale: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: [0.34, 1.56, 0.64, 1] },
  },
};

// ============================================
// TRANSITIONS DE PAGE
// ============================================

export const pageTransition: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.19, 1, 0.22, 1] },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.3, ease: [0.19, 1, 0.22, 1] },
  },
};

export const pageTransitionSlide: Variants = {
  initial: { opacity: 0, x: 30 },
  animate: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.19, 1, 0.22, 1] },
  },
  exit: {
    opacity: 0,
    x: -30,
    transition: { duration: 0.3, ease: [0.19, 1, 0.22, 1] },
  },
};

// ============================================
// TEXT REVEAL (par mot/caractère)
// ============================================

export const textRevealLine: Variants = {
  hidden: { opacity: 0, y: '100%' },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.19, 1, 0.22, 1] },
  },
};

export const textRevealWord: Variants = {
  hidden: { opacity: 0, y: '100%' },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.19, 1, 0.22, 1] },
  },
};

export const textRevealChar: Variants = {
  hidden: { opacity: 0, y: '100%' },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: [0.19, 1, 0.22, 1] },
  },
};

// ============================================
// IMAGE REVEAL (avec masque clip-path)
// ============================================

export const imageReveal: Variants = {
  hidden: { clipPath: 'inset(0 100% 0 0)' },
  visible: {
    clipPath: 'inset(0 0 0 0)',
    transition: { duration: 1, ease: [0.19, 1, 0.22, 1] },
  },
};

export const imageRevealVertical: Variants = {
  hidden: { clipPath: 'inset(100% 0 0 0)' },
  visible: {
    clipPath: 'inset(0 0 0 0)',
    transition: { duration: 1, ease: [0.19, 1, 0.22, 1] },
  },
};

export const imageScaleReveal: Variants = {
  hidden: { scale: 1.15, clipPath: 'inset(0 100% 0 0)' },
  visible: {
    scale: 1,
    clipPath: 'inset(0 0 0 0)',
    transition: { duration: 1.2, ease: [0.19, 1, 0.22, 1] },
  },
};

// ============================================
// HOVER / INTERACTION
// ============================================

export const hoverLift = {
  whileHover: {
    y: -8,
    transition: { duration: 0.3, ease: [0.19, 1, 0.22, 1] },
  },
  whileTap: {
    scale: 0.98,
    transition: { duration: 0.1 },
  },
};

export const hoverScale = {
  whileHover: {
    scale: 1.03,
    transition: { duration: 0.3, ease: [0.19, 1, 0.22, 1] },
  },
  whileTap: {
    scale: 0.98,
    transition: { duration: 0.1 },
  },
};

export const hoverGlow = {
  whileHover: {
    boxShadow: '0 20px 40px -10px rgba(227, 107, 58, 0.4)',
    transition: { duration: 0.3, ease: [0.19, 1, 0.22, 1] },
  },
};

export const magneticHover = {
  whileHover: {
    transition: { type: 'spring', stiffness: 400, damping: 17 },
  },
};

// ============================================
// FLOAT / PULSE / LOOP
// ============================================

export const float: Variants = {
  animate: {
    y: [-20, 20, -20],
    transition: { duration: 6, ease: 'easeInOut', repeat: Infinity, repeatType: 'loop' },
  },
};

export const floatSlow: Variants = {
  animate: {
    y: [-15, 15, -15],
    transition: { duration: 8, ease: 'easeInOut', repeat: Infinity, repeatType: 'loop' },
  },
};

export const pulseSoft: Variants = {
  animate: {
    opacity: [1, 0.7, 1],
    transition: { duration: 3, ease: 'easeInOut', repeat: Infinity },
  },
};

export const rotateSlow: Variants = {
  animate: {
    rotate: 360,
    transition: { duration: 20, ease: 'linear', repeat: Infinity },
  },
};

// ============================================
// MODAL / OVERLAY
// ============================================

export const modalOverlay: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.3, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2, ease: 'easeIn' },
  },
};

export const modalContent: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.34, 1.56, 0.64, 1] },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 20,
    transition: { duration: 0.2, ease: [0.19, 1, 0.22, 1] },
  },
};

// ============================================
// NAVIGATION / MENU
// ============================================

export const navItem: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: [0.19, 1, 0.22, 1], delay: i * 0.05 },
  }),
  exit: {
    opacity: 0,
    x: 20,
    transition: { duration: 0.2, ease: [0.19, 1, 0.22, 1] },
  },
};

export const mobileMenu: Variants = {
  closed: { height: 0, opacity: 0 },
  open: {
    height: 'auto',
    opacity: 1,
    transition: { duration: 0.4, ease: [0.19, 1, 0.22, 1] },
  },
};

// ============================================
// SCROLL REVEAL (pour whileInView)
// ============================================

export const scrollRevealUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.19, 1, 0.22, 1] },
  },
};

export const scrollRevealLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.19, 1, 0.22, 1] },
  },
};

export const scrollRevealRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.19, 1, 0.22, 1] },
  },
};

export const scrollRevealScale: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: [0.34, 1.56, 0.64, 1] },
  },
};

// ============================================
// HELPER POUR RÉDUCED MOTION
// ============================================

