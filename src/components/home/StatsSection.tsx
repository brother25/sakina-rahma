'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { useTranslations } from 'next-intl';

interface StatsSectionProps {
  locale: string;
}

const stats = [
  { value: 50, suffix: '+', labelKey: 'stats.retreats' },
  { value: 500, suffix: '+', labelKey: 'stats.women' },
  { value: 100, suffix: '%', labelKey: 'stats.satisfaction' },
  { value: 8, suffix: 'ans', labelKey: 'stats.experience' },
];

export function StatsSection({ locale }: StatsSectionProps) {
  const t = useTranslations('home.stats');
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      className="py-16 lg:py-24 bg-sahara-900"
      aria-labelledby="stats-title"
    >
      <div className="container-main">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
        >
          <h2 id="stats-title" className="heading-h2 text-white mb-4">
            {t('title')}
          </h2>
          <p className="text-lead text-sahara-300">
            {t('subtitle')}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.labelKey}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.9 }}
              transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1], delay: index * 0.1 }}
              className="text-center"
            >
              <div className="relative inline-block mb-4">
                <motion.span
                  className="font-display text-display-xl lg:text-display-lg text-white"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  {stat.value}
                  <span className="text-display-md lg:text-display-sm font-normal text-terracotta-400">
                    {stat.suffix}
                  </span>
                </motion.span>
                <motion.div
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-0.5 bg-terracotta-500"
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1], delay: 0.5 + index * 0.1 }}
                  aria-hidden="true"
                />
              </div>
              <p className="text-body-lg text-sahara-300 font-medium">
                {t(stat.labelKey)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}