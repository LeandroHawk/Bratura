import type { Locale } from '@bratura/shared/primitives/external/locale/enum';
import { localizedPathFromLocale } from '@/features/common/utils/locale-path';
import { SITE_DESCRIPTION, SITE_SLOGAN, SITE_URL, TEAM } from '@/features/common/config/site';

/** Tells search engines what this is: a free web app, in the page's language, by this team. */
function webApplicationFromLocale(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Bratura',
    alternateName: SITE_SLOGAN[locale],
    // The same URL as the canonical: the home is the bare origin, no trailing slash.
    url: new URL(localizedPathFromLocale(locale, '/'), SITE_URL).href.replace(/\/$/, ''),
    description: SITE_DESCRIPTION[locale],
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    inLanguage: locale,
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
    creator: TEAM.map(({ name, linkedIn }) => ({ '@type': 'Person', name, sameAs: linkedIn })),
  };
}

export function WebApplicationJsonLd({ locale }: { locale: Locale }) {
  return (
    <script
      type="application/ld+json"
      // Escaping "<" keeps the JSON from closing the script tag early.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(webApplicationFromLocale(locale)).replace(/</g, '\\u003c'),
      }}
    />
  );
}
