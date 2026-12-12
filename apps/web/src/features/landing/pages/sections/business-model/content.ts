import type { Locale } from '@bratura/shared/primitives/external/locale/enum';
import type { OrganizationPlanId } from '@/features/common/content/organization-plans';

type Seat = { seat: string; box: boolean };

/**
 * Who uses Bratura and who pays for it, told as a theatre: every creator starts on stage for free;
 * those who pay sit in the audience. No prices: they are on `/organizacoes` (`features/AGENTS.md`).
 */
const ptBR = {
  /** One sentence per line, so the second never starts at the end of the first. */
  title: ['Subir ao palco é de graça.', 'Quem ganha tempo paga o ingresso.'],
  lead: 'O Bratura existe para quem não pode pagar um produtor. Por isso descobrir onde se inscrever e o que falta é grátis, sempre. Paga quem quer a inscrição montada com a gente ou cuida de muitos criadores.',
  stage: {
    title: 'Quem cria',
    price: 'R$ 0',
    priceNote: 'sempre',
    text: 'Artesão, músico, artista de teatro, de dança ou visual, muitas vezes MEI ou informal, da periferia ou do interior.',
    promise: 'Sem percentual do prêmio. Sem venda de dados.',
    includesLabel: 'Grátis, sempre',
    includes: [
      'Portfólio com link',
      'Editais em que você é apto',
      'O que falta e como tirar',
      'Aviso de prazo',
    ],
  },
  audience: {
    label: 'Na plateia, quem paga',
    status:
      'Hoje existe a demonstração para quem cria. Os painéis para organizações estão planejados.',
    frontRow: {
      seat: 'Primeira fila',
      box: false,
      title: 'Artistas e produtores independentes',
      pays: 'Só quando for se inscrever: por edital ou por mês, no Pix ou no cartão, pelo AbacatePay',
      text: 'O Bratura monta a inscrição com você: portfólio no formato do edital, rascunho dos textos e checklist de depois da seleção. No Pro, todos os editais.',
      demoLabel: 'Ver na demonstração, com a Dona Maria',
    },
    /** Where each organization sits; what it gets and pays is `ORGANIZATION_PLANS_CONTENT`. */
    organizationSeats: {
      associations: { seat: 'Fila A', box: false },
      cultureDepartments: { seat: 'Fila B', box: false },
      sponsors: { seat: 'Camarote', box: true },
    } satisfies Record<OrganizationPlanId, Seat>,
  },
  organizationsQuestion: 'Associação, cooperativa, secretaria de cultura ou patrocinador?',
};

export const BUSINESS_MODEL_CONTENT: Record<Locale, typeof ptBR> = {
  'pt-BR': ptBR,
  en: {
    title: ['Getting on stage is free.', 'Those who save time buy the tickets.'],
    lead: 'Bratura exists for people who cannot pay a producer. So finding where to apply and what is missing is free, always. Those who want the application built with us, or serve many creators, pay.',
    stage: {
      title: 'Creators',
      price: 'R$ 0',
      priceNote: 'always',
      text: 'Artisans, musicians, theatre, dance and visual artists, often MEI or informal, from the outskirts or the countryside.',
      promise: 'No share of the prize. No selling of data.',
      includesLabel: 'Free, always',
      includes: [
        'Portfolio with a link',
        'Calls you qualify for',
        'What is missing and how to get it',
        'Deadline alerts',
      ],
    },
    audience: {
      label: 'In the audience, those who pay',
      status: 'Today there is the demo for creators. The panels for organizations are planned.',
      frontRow: {
        seat: 'Front row',
        box: false,
        title: 'Independent artists and producers',
        pays: 'Only when applying: per call or per month, by Pix or card, through AbacatePay',
        text: "Bratura builds the application with you: the portfolio in the call's format, a draft of the texts and the checklist for after selection. With Pro, every call.",
        demoLabel: 'See it in the demo, with Dona Maria',
      },
      organizationSeats: {
        associations: { seat: 'Row A', box: false },
        cultureDepartments: { seat: 'Row B', box: false },
        sponsors: { seat: 'Box seats', box: true },
      },
    },
    organizationsQuestion: 'An association, a cooperative, a culture department or a sponsor?',
  },
};
