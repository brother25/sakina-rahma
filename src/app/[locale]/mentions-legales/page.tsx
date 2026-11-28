import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'legal.mentions' });

  return {
    title: t('title'),
    description: t('description'),
  };
}

export default async function MentionsLegalesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'legal.mentions' });

  return (
    <div className="min-h-screen bg-sahara-50 py-16 lg:py-24">
      <div className="container-main">
        <div className="max-w-3xl mx-auto">
          <h1 className="heading-h2 mb-8">{t('title')}</h1>
          <div className="prose prose-sahara max-w-none">
            <section className="mb-8">
              <h2 className="heading-h4 mb-4">{t('sections.editeur.title')}</h2>
              <p>{t('sections.editeur.content')}</p>
            </section>
            <section className="mb-8">
              <h2 className="heading-h4 mb-4">{t('sections.hebergement.title')}</h2>
              <p>{t('sections.hebergement.content')}</p>
            </section>
            <section className="mb-8">
              <h2 className="heading-h4 mb-4">{t('sections.propriete.title')}</h2>
              <p>{t('sections.propriete.content')}</p>
            </section>
            <section className="mb-8">
              <h2 className="heading-h4 mb-4">{t('sections.donnees.title')}</h2>
              <p>{t('sections.donnees.content')}</p>
            </section>
            <section className="mb-8">
              <h2 className="heading-h4 mb-4">{t('sections.cookies.title')}</h2>
              <p>{t('sections.cookies.content')}</p>
            </section>
            <section className="mb-8">
              <h2 className="heading-h4 mb-4">{t('sections.responsabilite.title')}</h2>
              <p>{t('sections.responsabilite.content')}</p>
            </section>
            <section className="mb-8">
              <h2 className="heading-h4 mb-4">{t('sections.droit.title')}</h2>
              <p>{t('sections.droit.content')}</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}