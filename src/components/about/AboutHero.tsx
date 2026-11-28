'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

interface AboutHeroProps {
  locale: string;
}

export function AboutHero({ locale }: AboutHeroProps) {
  const t = useTranslations('about.hero');

  return (
    <section className="relative min-h-[50vh] flex items-center justify-center bg-sahara-900 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-sahara-900 via-sahara-800 to-transparent" />
      <div className="absolute inset-0 bg-[url('/images/about/hero-bg.jpg')] bg-cover bg-center opacity-30" />
      <div className="container-main relative z-10 py-20 lg:py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
        >
          <h1 className="heading-display text-white mb-6">{t('title')}</h1>
          <p className="text-body-lg text-sahara-200 max-w-2xl mx-auto">{t('subtitle')}</p>
        </motion.div>
      </div>
    </section>
  );
}