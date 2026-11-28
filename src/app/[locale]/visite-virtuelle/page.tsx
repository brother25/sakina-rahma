import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { VirtualTourViewer } from '@/components/virtual-tour/VirtualTourViewer';
import { ScrollReveal } from '@/components/animations/ScrollReveal';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'virtualTour.meta' });

  return {
    title: t('title'),
    description: t('description'),
    openGraph: {
      title: t('ogTitle'),
      description: t('ogDescription'),
      type: 'website',
    },
  };
}

export default async function VirtualTourPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'virtualTour' });

  return (
    <div className="min-h-screen bg-sahara-50">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-sahara-900">
        <div className="absolute inset-0 bg-gradient-to-b from-sahara-900 via-sahara-800 to-transparent" />
        <div className="absolute inset-0 bg-[url('/images/virtual-tour/hero-bg.jpg')] bg-cover bg-center opacity-30" />
        <div className="container-main relative z-10 py-20 lg:py-32">
          <ScrollReveal direction="up" delay={0.1}>
            <h1 className="heading-display text-white text-center mb-6">{t('hero.title')}</h1>
            <p className="text-body-lg text-sahara-200 text-center max-w-2xl mx-auto">{t('hero.subtitle')}</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Virtual Tour Viewer */}
      <section className="container-main py-16 lg:py-24">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Viewer */}
          <div className="lg:col-span-2">
            <ScrollReveal direction="up" delay={0.2}>
              <VirtualTourViewer />
            </ScrollReveal>

            {/* Scene Description */}
            <ScrollReveal direction="up" delay={0.3} className="mt-8">
              <div className="card-base p-6">
                <h2 className="heading-h3 mb-4">{t('currentSceneInfo.title')}</h2>
                <p className="text-body text-sahara-600" id="scene-description">
                  {t('currentSceneInfo.defaultDescription')}
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <ScrollReveal direction="up" delay={0.3}>
              <div className="card-base p-6 sticky top-24">
                <h3 className="heading-h4 mb-4">{t('sidebar.navigation')}</h3>
                <nav aria-label={t('sidebar.navigation')}>
                  <ul className="space-y-2" role="list">
                    {[
                      { id: 'salon', label: t('scenes.salon') },
                      { id: 'chambre-1', label: t('scenes.chambre1') },
                      { id: 'terrasse', label: t('scenes.terrasse') },
                      { id: 'jardin', label: t('scenes.jardin') },
                      { id: 'hammam', label: t('scenes.hammam') },
                    ].map((scene) => (
                      <li key={scene.id}>
                        <button
                          className="w-full text-left px-4 py-3 rounded-xl text-body font-medium transition-all duration-200 text-sahara-700 hover:bg-sahara-50 hover:text-terracotta-600 flex items-center gap-3"
                          data-scene={scene.id}
                        >
                          <span className="w-2 h-2 rounded-full bg-sahara-300 transition-colors" />
                          {scene.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.4}>
              <div className="card-base p-6">
                <h3 className="heading-h4 mb-4">{t('sidebar.highlights')}</h3>
                <ul className="space-y-3" role="list">
                  {[
                    t('highlights.hammam'),
                    t('highlights.pool'),
                    t('highlights.atlasView'),
                    t('highlights.terrace'),
                    t('highlights.garden'),
                  ].map((highlight, i) => (
                    <li key={i} className="flex items-start gap-3 text-body text-sahara-600">
                      <svg className="w-5 h-5 text-terracotta-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.5}>
              <div className="card-elevated p-6 text-center">
                <h3 className="heading-h4 mb-2">{t('sidebar.bookCTA.title')}</h3>
                <p className="text-body text-sahara-600 mb-6">{t('sidebar.bookCTA.description')}</p>
                <a href={`/${locale}/contact`} className="btn-primary w-full">
                  {t('sidebar.bookCTA.button')}
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-main">
          <ScrollReveal direction="up" delay={0.1}>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="heading-h2 mb-4">{t('howItWorks.title')}</h2>
              <p className="text-lead text-sahara-600">{t('howItWorks.subtitle')}</p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: 'mouse', title: t('howItWorks.steps.drag.title'), desc: t('howItWorks.steps.drag.desc') },
              { icon: 'touch', title: t('howItWorks.steps.touch.title'), desc: t('howItWorks.steps.touch.desc') },
              { icon: 'gyro', title: t('howItWorks.steps.gyro.title'), desc: t('howItWorks.steps.gyro.desc') },
            ].map((step, i) => (
              <ScrollReveal key={i} direction="up" delay={0.2 + i * 0.1}>
                <div className="card-base p-6 text-center h-full">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-terracotta-100 flex items-center justify-center text-terracotta-600">
                    {step.icon === 'mouse' && (
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    )}
                    {step.icon === 'touch' && (
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                    )}
                    {step.icon === 'gyro' && (
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    )}
                  </div>
                  <h3 className="heading-h4 mb-2">{step.title}</h3>
                  <p className="text-body text-sahara-600">{step.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}