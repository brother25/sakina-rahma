'use client';

import { motion } from 'framer-motion';
import { Heart, Leaf, Users, Sparkles, Shield, Sun } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface MissionValuesProps {
  locale: string;
}

const values = [
  {
    icon: Heart,
    titleKey: 'missionValues.values.authenticity.title',
    descKey: 'missionValues.values.authenticity.desc',
    color: 'zellige',
  },
  {
    icon: Leaf,
    titleKey: 'missionValues.values.nature.title',
    descKey: 'missionValues.values.nature.desc',
    color: 'oasis',
  },
  {
    icon: Users,
    titleKey: 'missionValues.values.sisterhood.title',
    descKey: 'missionValues.values.sisterhood.desc',
    color: 'terracotta',
  },
  {
    icon: Sparkles,
    titleKey: 'missionValues.values.transformation.title',
    descKey: 'missionValues.values.transformation.desc',
    color: 'atlas',
  },
  {
    icon: Shield,
    titleKey: 'missionValues.values.safety.title',
    descKey: 'missionValues.values.safety.desc',
    color: 'sahara',
  },
  {
    icon: Sun,
    titleKey: 'missionValues.values.joy.title',
    descKey: 'missionValues.values.joy.desc',
    color: 'terracotta',
  },
];

export function MissionValues({ locale }: MissionValuesProps) {
  const t = useTranslations('about.missionValues');

  return (
    <section className="py-16 lg:py-24 bg-sahara-50" aria-labelledby="mission-title">
      <div className="container-main">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
        >
          <h2 id="mission-title" className="heading-h2 mb-4">{t('title')}</h2>
          <p className="text-lead text-sahara-600">{t('subtitle')}</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((value, index) => (
            <motion.article
              key={value.titleKey}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1], delay: index * 0.1 }}
              className="card-base p-6 text-center h-full group"
            >
              <div className={`w-14 h-14 rounded-xl bg-${value.color}-100 flex items-center justify-center mx-auto mb-4 group-hover:bg-${value.color}-500 group-hover:text-white transition-all duration-300`} aria-hidden="true">
                <value.icon className={`w-7 h-7 text-${value.color}-600 group-hover:text-white transition-colors`} />
              </div>
              <h3 className="heading-h4 mb-3 text-sahara-900">{t(value.titleKey)}</h3>
              <p className="text-body text-sahara-600">{t(value.descKey)}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}