import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { ORGANIZATION_PLANS_CONTENT } from '@/features/common/content/organization-plans';
import { BusinessModel } from './BusinessModel';

test.each([
  ['pt-BR', '/organizacoes'],
  ['en', '/en/organizacoes'],
] as const)('in %s, organizations are sent to %s', (locale, href) => {
  const html = renderToStaticMarkup(<BusinessModel locale={locale} />);
  expect(html).toContain(`href="${href}"`);
  expect(html).toContain(ORGANIZATION_PLANS_CONTENT[locale].seeLink);
});

test('the price and its note stay two words when the text is read without styles', () => {
  const html = renderToStaticMarkup(<BusinessModel locale="pt-BR" />);
  const text = html.replace(/<[^>]+>/g, '');
  expect(text).toContain('R$ 0 sempre');
  expect(text).toContain('Subir ao palco é de graça. Quem ganha');
});
