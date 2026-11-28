'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

interface StorySectionProps {
  locale: string;
}

export function StorySection({ locale }: StorySectionProps) {
  const t = useTranslations('about.story');

  const paragraphs = t('paragraphs', { returnObjects: true }) as unknown as string[];

  return (
    <section className="py-16 lg:py-24 bg-white" aria-labelledby="story-title">
      <div className="container-main">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: "url('/images/about/story.jpg')" }}
                aria-hidden="true"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sahara-900/60 to-transparent" aria-hidden="true" />
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <p className="text-body-lg italic font-display text-center">«&nbsp;{t('quote')}&nbsp;»</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1], delay: 0.1 }}
          >
            <h2 id="story-title" className="heading-h2 mb-6">{t('title')}</h2>
            <div className="space-y-6 text-sahara-700">
              {paragraphs.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  className="text-body-lg leading-relaxed"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}