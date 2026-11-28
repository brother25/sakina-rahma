'use client';

import { motion } from 'framer-motion';
import { Instagram, Linkedin, Mail, Star } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface TeamSectionProps {
  locale: string;
}

const team = [
  {
    name: 'Nadia Sabir',
    roleKey: 'team.nadia.role',
    bioKey: 'team.nadia.bio',
    image: '/images/team/nadia.webp',
    certifications: ['Initiatrice Zéro Mental', 'Praticienne Bien-Être', 'Guide Méditation'],
    social: { instagram: '#', linkedin: '#', email: 'mailto:nadia@sakinarahma.com' },
  },
  {
    name: 'Fatima Zahra',
    roleKey: 'team.fatima.role',
    bioKey: 'team.fatima.bio',
    image: '/images/team/fatima.webp',
    certifications: ['Chef Cuisinière', 'Nutrition Holistique', 'Cuisine Végétale'],
    social: { instagram: '#', linkedin: '#', email: 'mailto:fatima@sakinarahma.com' },
  },
  {
    name: 'Amina El Idrissi',
    roleKey: 'team.amina.role',
    bioKey: 'team.amina.bio',
    image: '/images/team/amina.webp',
    certifications: ['Professeur Yoga', 'Thérapeute Ayurveda', 'Massage Thérapeutique'],
    social: { instagram: '#', linkedin: '#', email: 'mailto:amina@sakinarahma.com' },
  },
];

export function TeamSection({ locale }: TeamSectionProps) {
  const t = useTranslations('about.team');

  return (
    <section className="py-16 lg:py-24 bg-white" aria-labelledby="team-title">
      <div className="container-main">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
        >
          <h2 id="team-title" className="heading-h2 mb-4">{t('title')}</h2>
          <p className="text-lead text-sahara-600">{t('subtitle')}</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <motion.article
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1], delay: index * 0.1 }}
              className="card-base overflow-hidden"
            >
              <div className="relative h-64 overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out-expo"
                  style={{ backgroundImage: `url(${member.image})` }}
                  aria-hidden="true"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-sahara-900/80 to-transparent" aria-hidden="true" />
                <div className="absolute bottom-4 left-4 right-4 flex justify-center gap-3">
                  {Object.entries(member.social).map(([platform, url]) => (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white hover:text-terracotta-600 transition-all duration-200"
                      aria-label={platform}
                    >
                      {platform === 'instagram' && <Instagram className="w-5 h-5" />}
                      {platform === 'linkedin' && <Linkedin className="w-5 h-5" />}
                      {platform === 'email' && <Mail className="w-5 h-5" />}
                    </a>
                  ))}
                </div>
              </div>

              <div className="p-6 text-center">
                <h3 className="heading-h3 mb-1 text-sahara-900">{member.name}</h3>
                <p className="text-terracotta-600 font-medium mb-3">{t(member.roleKey)}</p>
                <p className="text-body text-sahara-600 mb-4">{t(member.bioKey)}</p>

                <div className="flex flex-wrap justify-center gap-2 mb-4" aria-label={t('certifications')}>
                  {member.certifications.map((cert, i) => (
                    <span key={i} className="px-3 py-1 rounded-full bg-sahara-100 text-sahara-700 text-caption font-medium">
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}