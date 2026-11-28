'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

interface FAQSectionProps {
  locale: string;
}

export function FAQSection({ locale }: FAQSectionProps) {
  const t = useTranslations('contact.faq');

  const items = t('items', { returnObjects: true }) as unknown as Array<{ question: string; answer: string }>;

  return (
    <section className="container-main pb-16 lg:pb-24">
      <div className="max-w-3xl mx-auto">
        <motion.h2
          className="heading-h2 text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          {t('title')}
        </motion.h2>
        <div className="space-y-4" role="list">
          {items.map((item, index) => (
            <motion.details
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="card-base group"
              role="listitem"
            >
              <summary className="p-6 cursor-pointer list-none flex items-center justify-between text-sahara-900 font-medium">
                {item.question}
                <svg className="w-5 h-5 text-sahara-400 group-open:rotate-180 transition-transform duration-200 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-6 pb-6 text-sahara-600 animate-slide-up">
                {item.answer}
              </div>
            </motion.details>
          ))}
        </div>
      </div>
    </section>
  );
}