'use client';

import { Mail, Phone, MapPin, Clock, Calendar, Send } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface ContactInfoProps {
  locale: string;
}

export function ContactInfo({ locale }: ContactInfoProps) {
  const t = useTranslations('contact.info');

  const contactItems = [
    {
      icon: MapPin,
      title: t('address.title'),
      content: t('address.content'),
      color: 'terracotta',
    },
    {
      icon: Phone,
      title: t('phone.title'),
      content: t('phone.content'),
      color: 'atlas',
      href: 'tel:+212600000000',
    },
    {
      icon: Mail,
      title: t('email.title'),
      content: t('email.content'),
      color: 'oasis',
      href: 'mailto:contact@sakinarahma.com',
    },
    {
      icon: Clock,
      title: t('hours.title'),
      content: t('hours.content'),
      color: 'zellige',
    },
  ];

  return (
    <div className="space-y-6">
      <h2 className="heading-h3">{t('title')}</h2>
      <p className="text-body text-sahara-600">{t('subtitle')}</p>

      <div className="space-y-5" role="list">
        {contactItems.map((item, index) => (
          <div
            key={index}
            className="card-base p-5 group"
            role="listitem"
          >
            <div className={`w-12 h-12 rounded-xl bg-${item.color}-100 flex items-center justify-center mb-4 group-hover:bg-${item.color}-500 group-hover:text-white transition-all duration-300`} aria-hidden="true">
              <item.icon className={`w-6 h-6 text-${item.color}-600 group-hover:text-white transition-colors`} />
            </div>
            <h3 className="heading-h4 mb-2 text-sahara-900">{item.title}</h3>
            {item.href ? (
              <a
                href={item.href}
                className="text-body text-sahara-600 hover:text-terracotta-600 transition-colors"
              >
                {item.content}
              </a>
            ) : (
              <p className="text-body text-sahara-600">{item.content}</p>
            )}
          </div>
        ))}
      </div>

      {/* Calendly CTA */}
      <div className="card-base p-6 bg-terracotta-50 border-terracotta-100">
        <div className="w-12 h-12 rounded-xl bg-terracotta-100 flex items-center justify-center mb-4" aria-hidden="true">
          <Calendar className="w-6 h-6 text-terracotta-600" />
        </div>
        <h3 className="heading-h4 mb-2 text-sahara-900">{t('calendly.title')}</h3>
        <p className="text-body text-sahara-600 mb-4">{t('calendly.subtitle')}</p>
        <a
          href="https://calendly.com/sakinarahma"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary inline-flex items-center gap-2"
        >
          <Send className="w-4 h-4" />
          {t('calendly.button')}
        </a>
      </div>
    </div>
  );
}