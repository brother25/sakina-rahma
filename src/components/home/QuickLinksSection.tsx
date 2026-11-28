'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mountain, Flame, TreePine, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTranslations } from 'next-intl';

interface QuickLinksSectionProps {
  locale: string;
}

const quickLinks = [
  {
    href: '/retreats',
    icon: Flame,
    labelKey: 'quickLinks.retreats.label',
    descKey: 'quickLinks.retreats.desc',
    color: 'terracotta',
    bgColor: 'terracotta-100',
  },
  {
    href: '/villa',
    icon: Mountain,
    labelKey: 'quickLinks.villa.label',
    descKey: 'quickLinks.villa.desc',
    color: 'atlas',
    bgColor: 'atlas-100',
  },
  {
    href: '/visite-virtuelle',
    icon: Sparkles,
    labelKey: 'quickLinks.virtualTour.label',
    descKey: 'quickLinks.virtualTour.desc',
    color: 'zellige',
    bgColor: 'zellige-100',
  },
  {
    href: '/contact',
    icon: TreePine,
    labelKey: 'quickLinks.contact.label',
    descKey: 'quickLinks.contact.desc',
    color: 'oasis',
    bgColor: 'oasis-100',
  },
];

export function QuickLinksSection({ locale }: QuickLinksSectionProps) {
  const t = useTranslations('home.quickLinks');

  return (
    <section className="py-16 lg:py-24 bg-white" aria-labelledby="quick-links-title">
      <div className="container-main">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
        >
          <h2 id="quick-links-title" className="heading-h2 mb-4">
            {t('title')}
          </h2>
          <p className="text-lead text-sahara-600">
            {t('subtitle')}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickLinks.map((link, index) => (
            <motion.article
              key={link.href}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1], delay: index * 0.1 }}
              className="group relative p-6 rounded-2xl bg-sahara-50 border border-sahara-100 hover:shadow-medium transition-all duration-300 ease-out-expo"
            >
              <Link
                href={`/${locale}${link.href}`}
                className="block h-full"
                aria-label={t(link.labelKey)}
              >
                <div className={cn(
                  'w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110',
                  `bg-${link.bgColor} text-${link.color}-600`
                )} aria-hidden="true">
                  <link.icon className="w-7 h-7" />
                </div>
                <h3 className="heading-h4 mb-2 text-sahara-900 group-hover:text-terracotta-600 transition-colors duration-200">
                  {t(link.labelKey)}
                </h3>
                <p className="text-body text-sahara-600">
                  {t(link.descKey)}
                </p>
              </Link>
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-terracotta-500 origin-bottom-right scale-x-0 group-hover:scale-x-100 group-hover:origin-bottom-left transition-transform duration-300 ease-out-expo"
                aria-hidden="true"
              />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}