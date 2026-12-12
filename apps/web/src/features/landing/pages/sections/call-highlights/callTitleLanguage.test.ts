import { expect, test } from 'vitest';
import { callTitleLanguageFromOfficialUrl } from './callTitleLanguage';

test.each([
  ['https://www.transartists.org/en/news/open-call-arcus', 'en'],
  ['https://transartists.org/en/news/x', 'en'],
  ['https://resartis.org/open-calls/x/', 'en'],
  ['https://mapacultural.secult.ce.gov.br/oportunidade/8537/', 'pt-BR'],
  // A host that only ends with the name is another site.
  ['https://nottransartists.org/x', 'pt-BR'],
  ['not a url', 'pt-BR'],
] as const)('%s is read as %s', (officialUrl, language) => {
  expect(callTitleLanguageFromOfficialUrl(officialUrl)).toBe(language);
});
