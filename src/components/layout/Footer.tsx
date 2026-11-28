import Link from 'next/link';
import { Facebook, Instagram, Mail, MapPin, Phone, ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';

const footerLinks = {
  quick: [
    { href: '/', labelKey: 'footer.quick.home' },
    { href: '/retreats', labelKey: 'footer.quick.retreats' },
    { href: '/villa', labelKey: 'footer.quick.villa' },
    { href: '/virtual-tour', labelKey: 'footer.quick.virtualTour' },
    { href: '/contact', labelKey: 'footer.quick.contact' },
    { href: '/about', labelKey: 'footer.quick.about' },
  ],
  legal: [
    { href: '/legal', labelKey: 'footer.legal.terms' },
    { href: '/privacy', labelKey: 'footer.legal.privacy' },
    { href: '/cookies', labelKey: 'footer.legal.cookies' },
  ],
  social: [
    { href: 'https://instagram.com/sakinarahma', label: 'Instagram', icon: Instagram, ariaLabel: 'Instagram' },
    { href: 'https://facebook.com/sakinarahma', label: 'Facebook', icon: Facebook, ariaLabel: 'Facebook' },
    { href: 'mailto:contact@sakinarahma.com', label: 'Email', icon: Mail, ariaLabel: 'Email' },
  ],
};

export function Footer() {
  const t = useTranslations('footer');

  return (
    <footer className="bg-sahara-900 text-sahara-100" role="contentinfo">
      <div className="container-main py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6" aria-label="Sakina Rahma - Accueil">
              <span className="font-display text-2xl lg:text-3xl text-white tracking-tight">
                Sakina Rahma
              </span>
            </Link>
            <p className="text-body text-sahara-300 mb-6 leading-relaxed">
              {t('description')}
            </p>
            <div className="flex flex-wrap gap-4">
              {footerLinks.social.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.ariaLabel}
                  className="flex items-center justify-center w-10 h-10 rounded-full bg-sahara-800 text-sahara-300 hover:bg-terracotta-600 hover:text-white transition-all duration-300 ease-out-expo"
                >
                  <social.icon className="w-5 h-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <nav aria-label="Liens rapides">
            <h3 className="font-display text-heading-sm text-white mb-4">{t('quickLinks')}</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.quick.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body text-sahara-300 hover:text-terracotta-400 transition-colors duration-200 flex items-center gap-2"
                  >
                    {t(link.labelKey)}
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact Info */}
          <address className="not-italic" aria-label="Informations de contact">
            <h3 className="font-display text-heading-sm text-white mb-4">{t('contactInfo')}</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-terracotta-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-body text-sahara-300">{t('address.line1')}</p>
                  <p className="text-body text-sahara-300">{t('address.line2')}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-terracotta-400 flex-shrink-0" aria-hidden="true" />
                <a href="tel:+212600000000" className="text-body text-sahara-300 hover:text-terracotta-400 transition-colors duration-200">
                  {t('phone')}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-terracotta-400 flex-shrink-0" aria-hidden="true" />
                <a href="mailto:contact@sakinarahma.com" className="text-body text-sahara-300 hover:text-terracotta-400 transition-colors duration-200">
                  contact@sakinarahma.com
                </a>
              </div>
            </div>
          </address>

          {/* Newsletter */}
          <div aria-label="Inscription newsletter">
            <h3 className="font-display text-heading-sm text-white mb-4">{t('newsletter.title')}</h3>
            <p className="text-body text-sahara-300 mb-6">{t('newsletter.description')}</p>
            <form className="flex flex-col sm:flex-row gap-3" action="/api/newsletter" method="POST">
              <label htmlFor="email" className="sr-only">{t('newsletter.emailLabel')}</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder={t('newsletter.placeholder')}
                className="flex-1 px-4 py-3.5 text-body text-sahara-900 bg-white rounded-xl placeholder:text-sahara-400 focus:outline-none focus:ring-2 focus:ring-terracotta-500/20 focus:border-terracotta-500 border border-sahara-700"
                required
                autoComplete="email"
              />
              <button type="submit" className="btn-primary whitespace-nowrap">
                {t('newsletter.subscribe')}
              </button>
            </form>
            <p className="text-caption text-sahara-500 mt-3">{t('newsletter.privacy')}</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-sahara-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-body-sm text-sahara-500">
              © {new Date().getFullYear()} {t('copyright')}. {t('rightsReserved')}.
            </p>
            <nav aria-label="Mentions légales">
              <ul className="flex flex-wrap items-center justify-center gap-4 md:gap-6" role="list">
                {footerLinks.legal.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-body-sm text-sahara-500 hover:text-terracotta-400 transition-colors duration-200"
                    >
                      {t(link.labelKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}