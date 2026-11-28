import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'retreats.meta' });

  return {
    title: t('title'),
    description: t('description'),
  };
}

export default async function RetreatsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'retreats' });

  return (
    <div className="min-h-screen bg-sahara-50">
      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-center justify-center bg-sahara-900 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-sahara-900 via-sahara-800 to-transparent" />
        <div className="absolute inset-0 bg-[url('/images/retreats/hero-bg.jpg')] bg-cover bg-center opacity-30" />
        <div className="container-main relative z-10 py-20 lg:py-32 text-center">
          <h1 className="heading-display text-white mb-6 animate-slide-up">{t('hero.title')}</h1>
          <p className="text-body-lg text-sahara-200 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.15s' }}>
            {t('hero.subtitle')}
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="container-main -mt-12 relative z-10 pb-8">
        <div className="flex flex-wrap justify-center gap-3">
          {['all', 'upcoming', 'past', 'private'].map((filter) => (
            <button
              key={filter}
              className={`px-5 py-2 rounded-full text-body-sm font-medium transition-all duration-200 ${
                filter === 'all'
                  ? 'bg-terracotta-600 text-white shadow-soft'
                  : 'bg-white text-sahara-700 hover:bg-sahara-50 hover:text-terracotta-600'
              }`}
            >
              {t(`filters.${filter}`)}
            </button>
          ))}
        </div>
      </section>

      {/* Retreats Grid */}
      <section className="container-main py-8 lg:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              slug: 'hiver-desert',
              title: t('list.hiverDesert.title'),
              dates: t('list.hiverDesert.dates'),
              location: t('list.hiverDesert.location'),
              price: 12500,
              spots: 4,
              maxSpots: 10,
              image: '/images/retreats/hiver-desert.webp',
              tag: t('list.hiverDesert.tag'),
              facilitator: t('list.hiverDesert.facilitator'),
            },
            {
              slug: 'printemps-renouveau',
              title: t('list.printempsRenouveau.title'),
              dates: t('list.printempsRenouveau.dates'),
              location: t('list.printempsRenouveau.location'),
              price: 9800,
              spots: 7,
              maxSpots: 10,
              image: '/images/retreats/printemps.webp',
              tag: t('list.printempsRenouveau.tag'),
              facilitator: t('list.printempsRenouveau.facilitator'),
            },
            {
              slug: 'ete-serenite',
              title: t('list.eteSerenite.title'),
              dates: t('list.eteSerenite.dates'),
              location: t('list.eteSerenite.location'),
              price: 8900,
              spots: 10,
              maxSpots: 10,
              image: '/images/retreats/ete.webp',
              facilitator: t('list.eteSerenite.facilitator'),
            },
            {
              slug: 'automne-equilibre',
              title: t('list.automneEquilibre.title'),
              dates: t('list.automneEquilibre.dates'),
              location: t('list.automneEquilibre.location'),
              price: 9500,
              spots: 5,
              maxSpots: 10,
              image: '/images/retreats/automne.webp',
              tag: t('list.automneEquilibre.tag'),
              facilitator: t('list.automneEquilibre.facilitator'),
            },
            {
              slug: 'nouvel-an',
              title: t('list.nouvelAn.title'),
              dates: t('list.nouvelAn.dates'),
              location: t('list.nouvelAn.location'),
              price: 11000,
              spots: 3,
              maxSpots: 10,
              image: '/images/retreats/nouvel-an.webp',
              tag: t('list.nouvelAn.tag'),
              facilitator: t('list.nouvelAn.facilitator'),
            },
            {
              slug: 'privee',
              title: t('list.privee.title'),
              dates: t('list.privee.dates'),
              location: t('list.privee.location'),
              price: 15000,
              spots: 10,
              maxSpots: 10,
              image: '/images/retreats/privee.webp',
              tag: t('list.privee.tag'),
              facilitator: t('list.privee.facilitator'),
            },
          ].map((retreat) => (
            <article key={retreat.slug} className="card-elevated overflow-hidden group">
              <Link href={`/${locale}/retreats/${retreat.slug}`} className="block">
                <div className="relative h-56 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out-expo group-hover:scale-105"
                    style={{ backgroundImage: `url(${retreat.image})` }}
                    aria-hidden="true"
                  />
                  {retreat.tag && (
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 rounded-full bg-terracotta-600 text-sahara-50 text-caption font-medium">
                        {retreat.tag}
                      </span>
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-sahara-900/90 to-transparent" aria-hidden="true" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-body-sm text-sahara-500 mb-3">
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                      {retreat.dates}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                      {retreat.location}
                    </span>
                  </div>
                  <h3 className="heading-h3 mb-2 text-sahara-900 group-hover:text-terracotta-600 transition-colors">
                    {retreat.title}
                  </h3>
                  <p className="text-body-sm text-sahara-500 mb-4">{retreat.facilitator}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-sahara-100">
                    <div>
                      <span className="text-display-sm font-display text-terracotta-600">
                        {retreat.price.toLocaleString()}
                      </span>
                      <span className="text-body text-sahara-500 ml-1">MAD</span>
                    </div>
                    <div className="flex items-center gap-1 text-body-sm text-sahara-500">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                      {retreat.spots}/{retreat.maxSpots}
                    </div>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Private Retreats CTA */}
      <section className="container-main pb-16 lg:pb-24">
        <div className="card-elevated p-8 lg:p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-atlas-500/10 to-oasis-500/10" aria-hidden="true" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="heading-h2 mb-4">{t('privateCTA.title')}</h2>
            <p className="text-lead text-sahara-600 mb-8">{t('privateCTA.subtitle')}</p>
            <a href={`/${locale}/contact`} className="btn-primary inline-flex">
              {t('privateCTA.button')}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

import Link from 'next/link';