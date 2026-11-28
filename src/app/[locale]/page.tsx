import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { HeroSection } from '@/components/home/HeroSection';
import { QuickLinksSection } from '@/components/home/QuickLinksSection';
import { UpcomingRetreatsSection } from '@/components/home/UpcomingRetreatsSection';
import { StatsSection } from '@/components/home/StatsSection';
import { TestimonialsCarousel } from '@/components/home/TestimonialsCarousel';
import { CTASection } from '@/components/home/CTASection';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'home.meta' });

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

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  return (
    <>
      <HeroSection locale={locale} />
      <QuickLinksSection locale={locale} />
      <UpcomingRetreatsSection locale={locale} />
      <StatsSection locale={locale} />
      <TestimonialsCarousel locale={locale} />
      <CTASection locale={locale} />
    </>
  );
}