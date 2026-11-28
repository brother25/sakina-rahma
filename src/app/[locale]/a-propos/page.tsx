import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { AboutHero } from '@/components/about/AboutHero';
import { MissionValues } from '@/components/about/MissionValues';
import { TeamSection } from '@/components/about/TeamSection';
import { StorySection } from '@/components/about/StorySectionClient';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'about.meta' });

  return {
    title: t('title'),
    description: t('description'),
  };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  return (
    <div className="min-h-screen bg-sahara-50">
      <AboutHero locale={locale} />
      <StorySection locale={locale} />
      <MissionValues locale={locale} />
      <TeamSection locale={locale} />
    </div>
  );
}