import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'villa.chambres.meta' });

  return {
    title: t('title'),
    description: t('description'),
  };
}

const rooms = [
  {
    id: 'atlas',
    nameKey: 'villa.chambres.rooms.atlas.name',
    descKey: 'villa.chambres.rooms.atlas.desc',
    capacity: 2,
    size: '35m²',
    features: ['Lit king-size', 'Salle de bain privative', 'Vue Atlas', 'Climatisation', 'Coffre-fort'],
    images: ['/images/villa/chambres/atlas-1.webp', '/images/villa/chambres/atlas-2.webp'],
  },
  {
    id: 'ourika',
    nameKey: 'villa.chambres.rooms.ourika.name',
    descKey: 'villa.chambres.rooms.ourika.desc',
    capacity: 2,
    size: '30m²',
    features: ['Lit queen-size', 'Salle de bain privative', 'Vue jardin', 'Climatisation', 'Coffre-fort'],
    images: ['/images/villa/chambres/ourika-1.webp', '/images/villa/chambres/ourika-2.webp'],
  },
  {
    id: 'tizi',
    nameKey: 'villa.chambres.rooms.tizi.name',
    descKey: 'villa.chambres.rooms.tizi.desc',
    capacity: 2,
    size: '28m²',
    features: ['Lits jumeaux', 'Salle de bain privative', 'Vue piscine', 'Climatisation', 'Coffre-fort'],
    images: ['/images/villa/chambres/tizi-1.webp', '/images/villa/chambres/tizi-2.webp'],
  },
  {
    id: 'sahara',
    nameKey: 'villa.chambres.rooms.sahara.name',
    descKey: 'villa.chambres.rooms.sahara.desc',
    capacity: 1,
    size: '22m²',
    features: ['Lit simple', 'Salle de bain privative', 'Vue montagne', 'Climatisation', 'Coffre-fort'],
    images: ['/images/villa/chambres/sahara-1.webp', '/images/villa/chambres/sahara-2.webp'],
  },
];

export default async function ChambresPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'villa.chambres' });

  return (
    <div className="min-h-screen bg-sahara-50">
      {/* Hero */}
      <section className="relative min-h-[40vh] flex items-center justify-center bg-sahara-900 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-sahara-900 via-sahara-800 to-transparent" />
        <div className="container-main relative z-10 py-20 lg:py-32 text-center">
          <h1 className="heading-display text-white mb-4 animate-slide-up">{t('hero.title')}</h1>
          <p className="text-body-lg text-sahara-200 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.15s' }}>
            {t('hero.subtitle')}
          </p>
        </div>
      </section>

      {/* Back link */}
      <section className="container-main pt-8">
        <Link href={`/${locale}/villa`} className="inline-flex items-center gap-2 text-sahara-600 hover:text-terracotta-600 transition-colors text-body-sm font-medium">
          <ChevronLeft className="w-4 h-4" />
          {t('backToVilla')}
        </Link>
      </section>

      {/* Rooms Grid */}
      <section className="container-main py-8 lg:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {rooms.map((room, index) => (
            <article key={room.id} className="card-base overflow-hidden group">
              <Link href={`/${locale}/villa/chambres/${room.id}`} className="block">
                <div className="relative h-48 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out-expo group-hover:scale-105"
                    style={{ backgroundImage: `url(${room.images[0]})` }}
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-sahara-900/90 to-transparent" aria-hidden="true" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="heading-h4">{t(room.nameKey)}</h3>
                    <p className="text-body-sm text-sahara-200">{room.size} • {room.capacity} {t('persons')}</p>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-body text-sahara-600 mb-4 line-clamp-2">{t(room.descKey)}</p>
                  <ul className="space-y-2 mb-5" role="list">
                    {room.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-body-sm text-sahara-700">
                        <svg className="w-4 h-4 text-terracotta-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <span className="inline-flex items-center gap-1 text-terracotta-600 font-medium text-body-sm group-hover:gap-2 transition-all">
                    {t('viewDetails')}
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-main pb-16 lg:pb-24">
        <div className="card-elevated p-8 lg:p-12 text-center">
          <h2 className="heading-h2 mb-4">{t('cta.title')}</h2>
          <p className="text-lead text-sahara-600 mb-8">{t('cta.subtitle')}</p>
          <Link href={`/${locale}/contact`} className="btn-primary inline-flex">
            {t('cta.button')}
          </Link>
        </div>
      </section>
    </div>
  );
}