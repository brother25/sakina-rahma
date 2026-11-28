'use client';

import { motion, useScroll, useTransform, useMotionValue } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowDown, Mountain, Sparkles, Leaf, Droplets, Sun } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useTranslations } from 'next-intl';

interface HeroSectionProps {
  locale: string;
}

export function HeroSection({ locale }: HeroSectionProps) {
  const t = useTranslations('home.hero');
  const reducedMotion = useReducedMotion();
  const [isLoaded, setIsLoaded] = useState(false);

  const scrollY = useMotionValue(0);
  const scrollYProgress = useMotionValue(0);

  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const mountainsRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const { scrollY: scrollYTracker } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  useEffect(() => {
    const unsubscribe = scrollYTracker.on('change', (latest: number) => {
      scrollY.set(latest);
      scrollYProgress.set(latest / 500);
    });
    return unsubscribe;
  }, [scrollYTracker, scrollY, scrollYProgress]);

  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.5, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const blur = useTransform(scrollYProgress, [0, 0.3, 1], [0, 10, 20]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-sahara-900"
      aria-labelledby="hero-title"
    >
      {/* Background Layers */}
      <div className="absolute inset-0 z-0">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-sahara-900 via-sahara-800 to-sahara-900" />

        {/* Mountain silhouette layer */}
        <motion.div
          ref={mountainsRef}
          className="absolute bottom-0 left-0 right-0 h-[60%] bg-[url('/images/hero/mountains.svg')] bg-cover bg-center bg-no-repeat opacity-60"
          style={{
            transform: reducedMotion ? undefined : y,
            opacity: reducedMotion ? 1 : opacity,
          }}
          aria-hidden="true"
        />

        {/* Atmospheric overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-sahara-900/80 via-transparent to-transparent" />

        {/* Subtle pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23e36b3a' fillOpacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Floating particles */}
      {!reducedMotion && (
        <motion.div
          ref={particlesRef}
          className="absolute inset-0 pointer-events-none z-10"
          animate={{
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
        >
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-terracotta-400/30"
              style={{
                width: Math.random() * 6 + 2,
                height: Math.random() * 6 + 2,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -100, 0],
                x: [0, Math.random() * 50 - 25, 0],
                opacity: [0, 0.5, 0],
              }}
              transition={{
                duration: 15 + Math.random() * 10,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: Math.random() * 5,
              }}
            />
          ))}
        </motion.div>
      )}

      {/* Main Content */}
      <div className="container-main relative z-20 pt-32 pb-20">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1], delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-terracotta-500/20 text-terracotta-300 text-caption font-medium mb-8 backdrop-blur-sm border border-terracotta-500/30"
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>{t('badge')}</span>
          </motion.div>

          {/* Title with word-by-word reveal */}
          <motion.h1
            ref={titleRef}
            id="hero-title"
            className="heading-display mb-6 leading-[1.1]"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1], delay: 0.2 }}
            style={{
              filter: reducedMotion ? undefined : blur,
            }}
          >
            {t('title')}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            ref={subtitleRef}
            className="text-body-lg text-sahara-200 max-w-2xl mx-auto mb-12 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1], delay: 0.5 }}
          >
            {t('subtitle')}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            ref={ctaRef}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1], delay: 0.7 }}
          >
            <Link
              href={`/${locale}/retreats`}
              className="btn-primary group relative overflow-hidden"
              aria-label={t('cta.primary')}
            >
              <span className="relative z-10 flex items-center gap-2">
                {t('cta.primary')}
                <ArrowDown className="w-5 h-5 transition-transform group-hover:translate-y-1" aria-hidden="true" />
              </span>
              <motion.div
                className="absolute inset-0 bg-terracotta-700 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out-expo"
                aria-hidden="true"
              />
            </Link>
            <Link
              href={`/${locale}/visite-virtuelle`}
              className="btn-secondary group relative overflow-hidden"
              aria-label={t('cta.secondary')}
            >
              <span className="relative z-10 flex items-center gap-2">
                <Mountain className="w-5 h-5" aria-hidden="true" />
                {t('cta.secondary')}
              </span>
            </Link>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sahara-400 text-body-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1], delay: 1 }}
          >
            <div className="flex items-center gap-2">
              <Leaf className="w-5 h-5 text-oasis-400" aria-hidden="true" />
              <span>{t('features.nature')}</span>
            </div>
            <div className="flex items-center gap-2">
              <Droplets className="w-5 h-5 text-atlas-400" aria-hidden="true" />
              <span>{t('features.hammam')}</span>
            </div>
            <div className="flex items-center gap-2">
              <Sun className="w-5 h-5 text-terracotta-400" aria-hidden="true" />
              <span>{t('features.atlas')}</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-zellige-400" aria-hidden="true" />
              <span>{t('features.wellness')}</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        ref={scrollIndicatorRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-sahara-400"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 1.2 }}
        aria-hidden="true"
      >
        <span className="text-caption tracking-widest">{t('scrollDown')}</span>
        <motion.div
          className="w-6 h-10 border-2 border-sahara-400 rounded-full flex justify-center pt-2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <motion.div
            className="w-1.5 h-1.5 bg-sahara-400 rounded-full"
            animate={{ opacity: [1, 0.3, 1], scale: [1, 0.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </motion.div>

      {/* Decorative corner elements */}
      <div className="absolute top-8 left-8 w-24 h-24 border-t-2 border-l-2 border-terracotta-500/30 rounded-tl-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute top-8 right-8 w-24 h-24 border-t-2 border-r-2 border-terracotta-500/30 rounded-tr-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-8 left-8 w-24 h-24 border-b-2 border-l-2 border-terracotta-500/30 rounded-bl-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-8 right-8 w-24 h-24 border-b-2 border-r-2 border-terracotta-500/30 rounded-br-3xl pointer-events-none" aria-hidden="true" />
    </section>
  );
}