import createMiddleware from 'next-intl/middleware';
import { locales, defaultLocale, localeDirections } from './lib/i18n';

export default createMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'always',
  localeDetection: true,
  // Ajouter la direction dans les headers pour le SSR
  alternateLinks: true,
});

export const config = {
  // Matcher toutes les routes sauf les fichiers statiques et l'API
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};