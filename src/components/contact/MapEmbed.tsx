'use client';

import { useTranslations } from 'next-intl';

export function MapEmbed() {
  const t = useTranslations('contact.map');

  return (
    <div className="card-base overflow-hidden">
      <div className="aspect-video relative">
        <iframe
          title={t('title')}
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3297.123456789!2d-7.6123!3d31.2345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDE0JzA0LjIiTiA3wrAzNycMTQuMiJX!5e0!3m2!1sfr!2sma!4v1234567890"
          className="absolute inset-0 w-full h-full border-0"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="p-6 bg-sahara-50 border-t border-sahara-100">
        <p className="text-body-sm text-sahara-500 text-center">
          {t('subtitle')}
        </p>
      </div>
    </div>
  );
}