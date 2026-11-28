'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, Users, Tag, ChevronLeft, ChevronRight } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { useTranslations } from 'next-intl';

interface UpcomingRetreatsSectionProps {
  locale: string;
}

interface Retreat {
  id: string;
  slug: string;
  title: { fr: string; en: string; ar: string };
  dates: { fr: string; en: string; ar: string };
  location: { fr: string; en: string; ar: string };
  price: number;
  spots: number;
  maxSpots: number;
  image: string;
  tag?: { fr: string; en: string; ar: string };
}

const upcomingRetreats: Retreat[] = [
  {
    id: '1',
    slug: 'hiver-desert',
    title: { fr: 'Retraite Hiver & Désert', en: 'Winter & Desert Retreat', ar: 'خلوة الشتاء والصحراء' },
    dates: { fr: '15-22 Janvier 2025', en: 'Jan 15-22, 2025', ar: '١٥-٢٢ يناير ٢٠٢٥' },
    location: { fr: 'Villa + Désert Merzouga', en: 'Villa + Merzouga Desert', ar: 'الفيلا + صحراء مرزوكة' },
    price: 12500,
    spots: 4,
    maxSpots: 10,
    image: '/images/retreats/hiver-desert.webp',
    tag: { fr: 'Complet bientôt', en: 'Filling fast', ar: 'يكتمل قريباً' },
  },
  {
    id: '2',
    slug: 'printemps-renouveau',
    title: { fr: 'Printemps du Renouveau', en: 'Spring Renewal', ar: 'ربيع التجديد' },
    dates: { fr: '12-19 Avril 2025', en: 'Apr 12-19, 2025', ar: '١٢-١٩ أبريل ٢٠٢٥' },
    location: { fr: 'Villa Sakina Rahma', en: 'Sakina Rahma Villa', ar: 'فيلا سكينة رحمة' },
    price: 9800,
    spots: 7,
    maxSpots: 10,
    image: '/images/retreats/printemps.webp',
    tag: { fr: 'Nouveau', en: 'New', ar: 'جديد' },
  },
  {
    id: '3',
    slug: 'ete-serenite',
    title: { fr: 'Été Sérénité', en: 'Summer Serenity', ar: 'صيف السكينة' },
    dates: { fr: '21-28 Juin 2025', en: 'Jun 21-28, 2025', ar: '٢١-٢٨ يونيو ٢٠٢٥' },
    location: { fr: 'Villa Sakina Rahma', en: 'Sakina Rahma Villa', ar: 'فيلا سكينة رحمة' },
    price: 8900,
    spots: 10,
    maxSpots: 10,
    image: '/images/retreats/ete.webp',
  },
];

export function UpcomingRetreatsSection({ locale }: UpcomingRetreatsSectionProps) {
  const t = useTranslations('home.upcomingRetreats');
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentLocale = locale as 'fr' | 'en' | 'ar';

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? upcomingRetreats.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === upcomingRetreats.length - 1 ? 0 : prev + 1));
  };

  const retreat = upcomingRetreats[currentIndex];

  return (
    <section className="py-16 lg:py-24 bg-sahara-50" aria-labelledby="retreats-title">
      <div className="container-main">
        <motion.div
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
        >
          <div>
            <h2 id="retreats-title" className="heading-h2 mb-4">
              {t('title')}
            </h2>
            <p className="text-lead text-sahara-600 max-w-xl">
              {t('subtitle')}
            </p>
          </div>
          <Link
            href={`/${locale}/retreats`}
            className="btn-secondary self-start lg:self-auto"
          >
            {t('viewAll')}
          </Link>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={retreat.id}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
            className="relative"
          >
            <div className="card-elevated overflow-hidden">
              <div className="relative h-64 lg:h-80 overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out-expo group-hover:scale-105"
                  style={{ backgroundImage: `url(${retreat.image})` }}
                  aria-hidden="true"
                />
                {retreat.tag && (
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1.5 rounded-full bg-terracotta-600 text-sahara-50 text-caption font-medium">
                      {retreat.tag[currentLocale]}
                    </span>
                  </div>
                )}
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-sahara-900/90 to-transparent" aria-hidden="true" />
              </div>

              <div className="p-6 lg:p-8">
                <div className="flex flex-wrap items-center gap-4 mb-4 text-body-sm text-sahara-500">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" aria-hidden="true" />
                    {retreat.dates[currentLocale]}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                    {retreat.location[currentLocale]}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users className="w-4 h-4" aria-hidden="true" />
                    {t('spots', { current: retreat.spots, max: retreat.maxSpots })}
                  </span>
                </div>

                <h3 className="heading-h3 mb-4 text-sahara-900">
                  {retreat.title[currentLocale]}
                </h3>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-display-sm font-display text-terracotta-600">
                      {formatPrice(retreat.price, currentLocale)}
                    </span>
                    <span className="text-body text-sahara-500 ml-2">
                      {t('perPerson')}
                    </span>
                  </div>
                  <Link
                    href={`/${locale}/retreats/${retreat.slug}`}
                    className="btn-primary"
                  >
                    {t('discover')}
                  </Link>
                </div>
              </div>
            </div>

            {/* Navigation arrows */}
            <div className="flex justify-center gap-4 mt-6">
              <button
                onClick={goToPrev}
                className="w-12 h-12 rounded-full bg-white border border-sahara-200 flex items-center justify-center text-sahara-600 hover:bg-terracotta-50 hover:border-terracotta-300 hover:text-terracotta-600 transition-all duration-200 shadow-soft"
                aria-label={t('prevRetreat')}
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <div className="flex items-center gap-2">
                {upcomingRetreats.map((_, i) => (
                  <motion.button
                    key={i}
                    onClick={() => setCurrentIndex(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      i === currentIndex
                        ? 'bg-terracotta-600 w-8'
                        : 'bg-sahara-300 hover:bg-sahara-400'
                    }`}
                    aria-label={`${t('retreat')} ${i + 1}`}
                    aria-current={i === currentIndex ? 'true' : 'false'}
                  />
                ))}
              </div>
              <button
                onClick={goToNext}
                className="w-12 h-12 rounded-full bg-white border border-sahara-200 flex items-center justify-center text-sahara-600 hover:bg-terracotta-50 hover:border-terracotta-300 hover:text-terracotta-600 transition-all duration-200 shadow-soft"
                aria-label={t('nextRetreat')}
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

import { useState } from 'react';