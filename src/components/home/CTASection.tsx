'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface CTASectionProps {
  locale: string;
}

export function CTASection({ locale }: CTASectionProps) {
  const t = useTranslations('home.cta');

  return (
    <section className="py-16 lg:py-24 bg-sahara-900 relative overflow-hidden" aria-labelledby="cta-title">
      <div className="absolute inset-0 bg-[url('/images/hero/cta-pattern.svg')] bg-center bg-cover opacity-5" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-r from-terracotta-900/20 via-transparent to-zellige-900/20" aria-hidden="true" />

      <div className="container-main relative z-10">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-terracotta-500/20 text-terracotta-300 text-caption font-medium mb-6 backdrop-blur-sm border border-terracotta-500/30"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1], delay: 0.2 }}
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>{t('badge')}</span>
          </motion.div>

          <h2 id="cta-title" className="heading-h2 text-white mb-6">
            {t('title')}
          </h2>

          <p className="text-body-lg text-sahara-300 mb-10 max-w-xl mx-auto leading-relaxed">
            {t('subtitle')}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href={`/${locale}/retreats`}
              className="btn-primary group relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                {t('cta.primary')}
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
            <Link
              href={`/${locale}/visite-virtuelle`}
              className="btn-secondary border-white/30 text-white hover:bg-white/10"
            >
              <span className="relative z-10 flex items-center gap-2">
                {t('cta.secondary')}
              </span>
            </Link>
          </div>

          <motion.p
            className="mt-8 text-body-sm text-sahara-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            {t('guarantee')}
          </motion.p>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-12 left-12 w-32 h-32 border-2 border-terracotta-500/20 rounded-full blur-xl" aria-hidden="true" />
      <div className="absolute bottom-12 right-12 w-48 h-48 border-2 border-zellige-500/20 rounded-full blur-xl" aria-hidden="true" />
    </section>
  );
}