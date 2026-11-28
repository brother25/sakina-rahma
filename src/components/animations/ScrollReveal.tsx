'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';
import { type Variants } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import { scrollRevealUp, scrollRevealLeft, scrollRevealRight, scrollRevealScale } from '@/lib/animations/variants';

interface ScrollRevealProps extends Omit<HTMLMotionProps<'div'>, 'initial' | 'animate' | 'viewport' | 'variants'> {
  children: React.ReactNode;
  direction?: 'up' | 'left' | 'right' | 'scale';
  delay?: number;
  duration?: number;
  once?: boolean;
  className?: string;
  margin?: string;
  threshold?: number;
}

const directionVariants: Record<'up' | 'left' | 'right' | 'scale', Variants> = {
  up: scrollRevealUp,
  left: scrollRevealLeft,
  right: scrollRevealRight,
  scale: scrollRevealScale,
};

export function ScrollReveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.7,
  once = true,
  className,
  margin = '50px',
  threshold = 0.1,
  ...props
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, amount: threshold });

  const variants = directionVariants[direction];

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={variants}
      custom={delay}
      className={cn(className)}
      transition={{ duration, delay, ease: [0.19, 1, 0.22, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function ScrollRevealText({
  children,
  splitBy = 'words',
  delay = 0,
  duration = 0.5,
  stagger = 0.05,
  className,
  ...props
}: {
  children: string;
  splitBy?: 'chars' | 'words' | 'lines';
  delay?: number;
  duration?: number;
  stagger?: number;
  className?: string;
} & Omit<HTMLMotionProps<'p'>, 'children'>) {
  const ref = useRef<HTMLParagraphElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const textVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const itemVariants = {
    chars: { hidden: { opacity: 0, y: '100%' }, visible: { opacity: 1, y: 0, transition: { duration } } },
    words: { hidden: { opacity: 0, y: '100%' }, visible: { opacity: 1, y: 0, transition: { duration } } },
    lines: { hidden: { opacity: 0, y: '100%' }, visible: { opacity: 1, y: 0, transition: { duration } } },
  };

  const splitText = (text: string) => {
    switch (splitBy) {
      case 'chars':
        return text.split('').map((char) => (char === ' ' ? ' ' : char));
      case 'words':
        return text.split(' ').map((word, i, arr) => (i === arr.length - 1 ? word : word + ' '));
      case 'lines':
        return text.split('\n').map((line, i, arr) => (i === arr.length - 1 ? line : line + '\n'));
      default:
        return [text];
    }
  };

  const parts = splitText(children);

  return (
    <motion.p
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={textVariants}
      className={cn(className)}
      {...props}
    >
      {parts.map((part, i) => (
        <motion.span key={i} variants={itemVariants[splitBy]} style={{ display: 'inline-block' }}>
          {part}
        </motion.span>
      ))}
    </motion.p>
  );
}