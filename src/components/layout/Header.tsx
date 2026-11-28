'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, Globe, ChevronDown } from 'lucide-react';
import { locales, defaultLocale, localeNames, localeDirections, localeFlags } from '@/lib/i18n';
import { useTranslations } from 'next-intl';

const navigation = [
  { href: '/', labelKey: 'nav.home' },
  { href: '/retreats', labelKey: 'nav.retreats' },
  { href: '/villa', labelKey: 'nav.villa' },
  { href: '/virtual-tour', labelKey: 'nav.virtualTour' },
  { href: '/contact', labelKey: 'nav.contact' },
  { href: '/about', labelKey: 'nav.about' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations('header');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLanguageChange = (locale: string) => {
    const currentPath = pathname.replace(`/${defaultLocale}`, '');
    router.push(`/${locale}${currentPath}`);
    setIsLanguageOpen(false);
  };

  const currentLocale = pathname.split('/')[1] as 'fr' | 'en' | 'ar';
  const isRTL = localeDirections[currentLocale] === 'rtl';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ease-out-expo ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-soft border-b border-sahara-100'
          : 'bg-transparent'
      }`}
      role="banner"
    >
      <nav className="container-main" aria-label="Navigation principale">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            href={`/${currentLocale}`}
            className="flex items-center gap-2 z-50"
            aria-label="Sakina Rahma - Accueil"
          >
            <span className="font-display text-2xl lg:text-3xl text-sahara-900 tracking-tight">
              Sakina Rahma
            </span>
            <span className="hidden sm:block text-caption text-terracotta-600 font-medium">
              Villa de Retraite
            </span>
          </Link>

          {/* Navigation Desktop */}
          <div className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => {
              const isActive = pathname === `/${currentLocale}${item.href}` ||
                (item.href !== '/' && pathname.startsWith(`/${currentLocale}${item.href}`));
              return (
                <Link
                  key={item.href}
                  href={`/${currentLocale}${item.href}`}
                  className={`relative px-3 py-2 text-body-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-terracotta-600'
                      : 'text-sahara-700 hover:text-terracotta-600'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {t(item.labelKey)}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-terracotta-600 rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Actions Desktop */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Sélecteur de langue */}
            <div className="relative">
              <button
                onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                className="flex items-center gap-2 px-3 py-2 text-body-sm font-medium text-sahara-700 hover:text-terracotta-600 transition-colors"
                aria-expanded={isLanguageOpen}
                aria-haspopup="listbox"
                aria-label="Changer de langue"
              >
                <Globe className="w-4 h-4" />
                <span>{localeFlags[currentLocale]} {localeNames[currentLocale]}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${isLanguageOpen ? 'rotate-180' : ''}`} />
              </button>

              {isLanguageOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white rounded-xl shadow-strong border border-sahara-100 py-2 animate-slide-down" role="listbox">
                  {locales.map((locale) => (
                    <button
                      key={locale}
                      onClick={() => handleLanguageChange(locale)}
                      role="option"
                      aria-selected={locale === currentLocale}
                      className={`w-full px-4 py-2 text-left text-body-sm font-medium transition-colors ${
                        locale === currentLocale
                          ? 'bg-terracotta-50 text-terracotta-600'
                          : 'text-sahara-700 hover:bg-sahara-50 hover:text-terracotta-600'
                      }`}
                    >
                      {localeFlags[locale]} {localeNames[locale]}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* CTA Réserver */}
            <Link
              href={`/${currentLocale}/contact`}
              className="btn-primary hidden sm:inline-flex"
            >
              {t('nav.bookNow')}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-sahara-700 hover:text-terracotta-600 transition-colors z-50"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div
            id="mobile-menu"
            className="lg:hidden overflow-hidden bg-white border-t border-sahara-100 animate-slide-down"
            role="navigation"
            aria-label="Menu mobile"
          >
            <div className="container-main py-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-caption text-terracotta-600 font-medium">MENU</span>
                <div className="flex items-center gap-4">
                  {/* Langue mobile */}
                  <div className="relative">
                    <button
                      onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                      className="flex items-center gap-2 px-3 py-2 text-body-sm font-medium text-sahara-700"
                      aria-expanded={isLanguageOpen}
                    >
                      <Globe className="w-4 h-4" />
                      {localeFlags[currentLocale]} {localeNames[currentLocale]}
                      <ChevronDown className={`w-4 h-4 ${isLanguageOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isLanguageOpen && (
                      <div className="absolute right-0 mt-2 w-40 bg-white rounded-xl shadow-strong border border-sahara-100 py-2">
                        {locales.map((locale) => (
                          <button
                            key={locale}
                            onClick={() => handleLanguageChange(locale)}
                            className={`w-full px-4 py-2 text-left text-body-sm font-medium ${
                              locale === currentLocale
                                ? 'bg-terracotta-50 text-terracotta-600'
                                : 'text-sahara-700 hover:bg-sahara-50'
                            }`}
                          >
                            {localeFlags[locale]} {localeNames[locale]}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-col space-y-2 pt-4 border-t border-sahara-100">
                {navigation.map((item) => {
                  const isActive = pathname === `/${currentLocale}${item.href}` ||
                    (item.href !== '/' && pathname.startsWith(`/${currentLocale}${item.href}`));
                  return (
                    <Link
                      key={item.href}
                      href={`/${currentLocale}${item.href}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`px-4 py-3 rounded-xl text-body font-medium transition-colors ${
                        isActive
                          ? 'bg-terracotta-50 text-terracotta-600'
                          : 'text-sahara-700 hover:bg-sahara-50 hover:text-terracotta-600'
                      }`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {t(item.labelKey)}
                    </Link>
                  );
                })}
              </div>

              <Link
                href={`/${currentLocale}/contact`}
                onClick={() => setIsMobileMenuOpen(false)}
                className="btn-primary text-center mt-4"
              >
                {t('nav.bookNow')}
              </Link>
            </div>
          </div>
        )}

        {/* Overlay pour fermer le menu mobile */}
        {isMobileMenuOpen && (
          <div
            className="lg:hidden fixed inset-0 bg-sahara-900/50 z-30 animate-fade-in"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-hidden="true"
          />
        )}
      </nav>
    </header>
  );
}