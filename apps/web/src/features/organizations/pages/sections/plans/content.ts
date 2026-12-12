import type { Locale } from '@bratura/shared/primitives/external/locale/enum';

/**
 * The page's own words around the plans; the plans and the page's name are
 * `ORGANIZATION_PLANS_CONTENT`. The price is the pitch's, word for word (`features/AGENTS.md`).
 */
const ptBR = {
  lead: 'Para quem cuida de muitos criadores de uma vez ou investe em cultura. O que as organizações pagam mantém o Bratura grátis para quem cria.',
  status:
    'Hoje o Bratura tem a demonstração para quem cria. Os painéis desta página estão planejados.',
  price: 'A partir de R$ 199 por mês',
  priceNote: 'até contratos anuais',
  creatorNote: 'Você cria? Para você o Bratura é grátis, sempre.',
  creatorLink: 'Criar meu portfólio',
};

export const PLANS_CONTENT: Record<Locale, typeof ptBR> = {
  'pt-BR': ptBR,
  en: {
    lead: 'For those who look after many creators at once or invest in culture. What organizations pay keeps Bratura free for creators.',
    status: 'Today Bratura has the demo for creators. The panels on this page are planned.',
    price: 'From R$ 199 a month (about US$ 35)',
    priceNote: 'up to annual contracts',
    creatorNote: 'Are you a creator? For you Bratura is free, always.',
    creatorLink: 'Create my portfolio',
  },
};
