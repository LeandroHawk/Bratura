import { ROUTES } from '@/features/common/config/routes';
import { SITE_DESCRIPTION, SITE_URL, TAGLINE } from '@/features/common/config/site';

/**
 * `/llms.txt` (llmstxt.org): what Bratura is, for an AI assistant fetching it to answer someone.
 * Only what the landing already says; the links are the public pages the sitemap lists.
 */
export function llmsTextFromSiteUrl(siteUrl: string = SITE_URL): string {
  return `# Bratura

> ${SITE_DESCRIPTION['pt-BR']}

${SITE_DESCRIPTION.en}

${TAGLINE['pt-BR']} / ${TAGLINE.en}

- For: Brazilian artisans, musicians and theatre, dance and visual artists, often MEI or informal.
- Free for creators, always: portfolio, the calls they qualify for, what is missing, deadline alerts.
- Every amount, deadline and requirement comes from an official source, with its link (Mapas
  Culturais and official pages registered by the team). When the source does not say, Bratura says
  "não informado". Sources that forbid automated reading are shown only as a link.
- First tested by Artesanato Cubatão SP (https://www.artesanatocubataosp.com.br/), a collective
  of master artisans recognized by Cubatão's culture department; reached through the team's network.
- Today: a working demo for creators (sign in as the fictional Dona Maria). Planned and paid:
  help building an application, and panels for associations, culture departments and sponsors.

## Pages

- [Bratura (pt-BR)](${siteUrl}): the landing, with open calls from official sources
- [Bratura (en)](${siteUrl}/en): the same, in English
- [Criar conta](${siteUrl}${ROUTES.signUp}): sign-up
- [Bratura para organizações](${siteUrl}${ROUTES.forOrganizations}): associations, culture
  departments and sponsors
- [Entrar](${siteUrl}${ROUTES.signIn}): sign-in and the demo with a fictional creator, Dona Maria

## Optional

- [Source code](https://github.com/LeandroHawk/Bratura): MIT, built for Hack Brasil 2026
`;
}
