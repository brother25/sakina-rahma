import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'legal.privacy' });

  return {
    title: t('title'),
    description: t('description'),
  };
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'legal.privacy' });

  return (
    <div className="min-h-screen bg-sahara-50 py-16 lg:py-24">
      <div className="container-main">
        <div className="max-w-3xl mx-auto">
          <h1 className="heading-h2 mb-8">{t('title')}</h1>
          <p className="text-body text-sahara-600 mb-8">{t('lastUpdated')}</p>
          <div className="prose prose-sahara max-w-none">
            <section className="mb-8">
              <h2 className="heading-h4 mb-4">{t('sections.responsable.title')}</h2>
              <p>{t('sections.responsable.content')}</p>
            </section>
            <section className="mb-8">
              <h2 className="heading-h4 mb-4">{t('sections.donnees.title')}</h2>
              <p>{t('sections.donnees.content')}</p>
            </section>
            <section className="mb-8">
              <h2 className="heading-h4 mb-4">{t('sections.finalites.title')}</h2>
              <p>{t('sections.finalites.content')}</p>
            </section>
            <section className="mb-8">
              <h2 className="heading-h4 mb-4">{t('sections.partage.title')}</h2>
              <p>{t('sections.partage.content')}</p>
            </section>
            <section className="mb-8">
              <h2 className="heading-h4 mb-4">{t('sections.duree.title')}</h2>
              <p>{t('sections.duree.content')}</p>
            </section>
            <section className="mb-8">
              <h2 className="heading-h4 mb-4">{t('sections.droits.title')}</h2>
              <p>{t('sections.droits.content')}</p>
            </section>
            <section className="mb-8">
              <h2 className="heading-h4 mb-4">{t('sections.securite.title')}</h2>
              <p>{t('sections.securite.content')}</p>
            </section>
            <section className="mb-8">
              <h2 className="heading-h4 mb-4">{t('sections.contact.title')}</h2>
              <p>{t('sections.contact.content')}</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}