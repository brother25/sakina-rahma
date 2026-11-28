import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { ContactForm } from '@/components/contact/ContactForm';
import { ContactInfo } from '@/components/contact/ContactInfo';
import { MapEmbed } from '@/components/contact/MapEmbed';
import { FAQSection } from '@/components/contact/FAQSection';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'contact.meta' });

  return {
    title: t('title'),
    description: t('description'),
  };
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'contact' });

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

      {/* Contact Content */}
      <section className="container-main -mt-12 relative z-10 py-8 lg:py-16">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-1">
            <ContactInfo locale={locale} />
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <ContactForm locale={locale} />
          </div>
        </div>

        {/* Map */}
        <div className="mt-16">
          <MapEmbed />
        </div>
      </section>

      {/* FAQ */}
      <FAQSection locale={locale} />
    </div>
  );
}