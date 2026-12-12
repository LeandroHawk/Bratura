import type { Locale } from '@bratura/shared/primitives/external/locale/enum';

/**
 * Who has used Bratura for real, told as they told the team: no quote marks until a quote they
 * approved, and how the team reached them, so the page stays as honest as its fictional example.
 */
const ptBR = {
  title: 'Quem já testou',
  lead: 'Criadores de verdade, não a personagem da demonstração.',
  testers: [
    {
      name: 'Artesanato Cubatão SP',
      medium: 'Bordado, costura criativa, macramê e crochê · Cubatão (SP)',
      text: 'Coletivo de mestres artesãos reconhecidos pela Secretaria de Cultura de Cubatão, pela Lei Paulo Gustavo, que busca ser Ponto de Cultura na cidade. Já tinha tentado outras ferramentas digitais e desistido pelo tamanho da burocracia e pelo pouco tempo. Testou o Bratura e aprovou: menos burocracia até o edital.',
      siteUrl: 'https://www.artesanatocubataosp.com.br/',
      siteLabel: 'Site do coletivo',
      logoUrl: '/testers/artesanato-cubatao-sp.png',
      logoLabel: 'Selo do Artesanato Cubatão SP: Feito à mão',
    },
  ],
  howWeMet: 'Chegamos ao coletivo pela rede da própria equipe.',
};

export const FIRST_TESTERS_CONTENT: Record<Locale, typeof ptBR> = {
  'pt-BR': ptBR,
  en: {
    title: 'Who has tried it',
    lead: 'Real creators, not the demo’s character.',
    testers: [
      {
        name: 'Artesanato Cubatão SP',
        medium: 'Embroidery, creative sewing, macramé and crochet · Cubatão (São Paulo state)',
        text: "A collective of master artisans recognized by Cubatão's culture department under the Paulo Gustavo law, now seeking to become a Ponto de Cultura (a federally recognized community culture hub) in the city. It had tried other digital tools and given up over the paperwork and the little time it had. It tried Bratura and approved: less paperwork on the way to a call.",
        siteUrl: 'https://www.artesanatocubataosp.com.br/',
        siteLabel: "The collective's website",
        logoUrl: '/testers/artesanato-cubatao-sp.png',
        logoLabel: 'Artesanato Cubatão SP seal: handmade',
      },
    ],
    howWeMet: 'We reached the collective through the team’s own network.',
  },
};
