import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { Mountain, Bed, Utensils, Trees, Flame, Sparkles } from 'lucide-react';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'villa.meta' });

  return {
    title: t('title'),
    description: t('description'),
  };
}

const villaSections = [
  {
    href: '/chambres',
    icon: Bed,
    titleKey: 'villa.sections.chambres.title',
    descKey: 'villa.sections.chambres.desc',
    image: '/images/villa/chambres/hero.webp',
    color: 'terracotta',
  },
  {
    href: '/equipements',
    icon: Utensils,
    titleKey: 'villa.sections.equipements.title',
    descKey: 'villa.sections.equipements.desc',
    image: '/images/villa/equipements/hero.webp',
    color: 'atlas',
  },
  {
    href: '/exterieur',
    icon: Trees,
    titleKey: 'villa.sections.exterieur.title',
    descKey: 'villa.sections.exterieur.desc',
    image: '/images/villa/exterieur/hero.webp',
    color: 'oasis',
  },
  {
    href: '/bien-etre',
    icon: Flame,
    titleKey: 'villa.sections.bienEtre.title',
    descKey: 'villa.sections.bienEtre.desc',
    image: '/images/villa/bien-etre/hero.webp',
    color: 'zellige',
  },
];

export default async function VillaPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'villa' });

  return (
    <div className="min-h-screen bg-sahara-50">
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-sahara-900 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-sahara-900 via-sahara-800 to-transparent" />
        <div className="absolute inset-0 bg-[url('/images/villa/hero-bg.jpg')] bg-cover bg-center opacity-30" />
        <div className="container-main relative z-10 py-20 lg:py-32 text-center">
          <h1 className="heading-display text-white mb-6 animate-slide-up">{t('hero.title')}</h1>
          <p className="text-body-lg text-sahara-200 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.15s' }}>
            {t('hero.subtitle')}
          </p>
        </div>
      </section>

      {/* Sections Grid */}
      <section className="container-main py-16 lg:py-24 -mt-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8">
          {villaSections.map((section, index) => (
            <Link
              key={section.href}
              href={`/${locale}/villa${section.href}`}
              className="group relative rounded-2xl overflow-hidden h-80 lg:h-96 bg-sahara-100"
              aria-label={t(section.titleKey)}
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out-expo group-hover:scale-105"
                style={{ backgroundImage: `url(${section.image})` }}
                aria-hidden="true"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sahara-900/90 via-sahara-900/20 to-transparent" aria-hidden="true" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center relative z-10">
                <div className={`w-16 h-16 rounded-full bg-${section.color}-500/20 flex items-center justify-center mb-4 group-hover:bg-${section.color}-500 group-hover:text-white transition-all duration-300`} aria-hidden="true">
                  <section.icon className={`w-8 h-8 text-${section.color}-600 group-hover:text-white transition-colors`} />
                </div>
                <h3 className="heading-h3 text-white mb-2">{t(section.titleKey)}</h3>
                <p className="text-body text-sahara-300 max-w-xs">{t(section.descKey)}</p>
                <div className="mt-4 flex items-center justify-center gap-2 text-white/80 text-body-sm group-hover:gap-4 transition-all duration-300">
                  <span>{t('explore')}</span>
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Virtual Tour CTA */}
      <section className="container-main pb-16 lg:pb-24">
        <Link
          href={`/${locale}/visite-virtuelle`}
          className="card-elevated p-8 lg:p-12 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-terracotta-500/10 to-zellige-500/10" aria-hidden="true" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <Sparkles className="w-12 h-12 text-terracotta-500 mx-auto mb-4" aria-hidden="true" />
            <h2 className="heading-h2 mb-4">{t('virtualTourCTA.title')}</h2>
            <p className="text-lead text-sahara-600 mb-8">{t('virtualTourCTA.subtitle')}</p>
            <span className="btn-primary inline-flex">{t('virtualTourCTA.button')}</span>
          </div>
        </Link>
      </section>
    </div>
  );
}