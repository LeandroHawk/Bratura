import { expect, test } from 'vitest';
import { llmsTextFromSiteUrl } from './llms-text';
import { PUBLIC_PATHS } from './routes';

const SITE = 'https://bratura.example';
const text = llmsTextFromSiteUrl(SITE);

test('opens with the name and the one-line summary llmstxt.org expects', () => {
  expect(text.startsWith('# Bratura\n\n> ')).toBe(true);
});

test.each(PUBLIC_PATHS)('links the public page %s on the given site', (path) => {
  expect(text).toContain(`(${SITE}${path === '/' ? '' : path})`);
});

test('links nothing on another origin but the source code and the tester it names', () => {
  const origins = new Set([...text.matchAll(/\((https?:\/\/[^/)]+)/g)].map((match) => match[1]));
  expect([...origins].sort()).toEqual(
    [SITE, 'https://github.com', 'https://www.artesanatocubataosp.com.br'].sort(),
  );
});
