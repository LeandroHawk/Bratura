/** Registry sources that write their calls in English: a screen reader needs their `lang`. */
const ENGLISH_SOURCE_HOSTS = ['transartists.org', 'resartis.org'];

function hostFromUrl(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return '';
  }
}

export function callTitleLanguageFromOfficialUrl(officialUrl: string): 'en' | 'pt-BR' {
  const host = hostFromUrl(officialUrl);
  return ENGLISH_SOURCE_HOSTS.some((english) => host === english || host.endsWith(`.${english}`))
    ? 'en'
    : 'pt-BR';
}
