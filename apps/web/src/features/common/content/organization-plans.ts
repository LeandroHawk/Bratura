import type { Locale } from '@bratura/shared/primitives/external/locale/enum';

/** The kinds of organization Bratura plans for, in the order every page lists them. */
export const ORGANIZATION_PLAN_IDS = ['associations', 'cultureDepartments', 'sponsors'] as const;

export type OrganizationPlanId = (typeof ORGANIZATION_PLAN_IDS)[number];

type OrganizationPlan = { title: string; pays: string; text: string };

const ptBR = {
  name: 'Bratura para organizações',
  seeLink: 'Veja o Bratura para organizações',
  availability: 'Planejado',
  plans: {
    associations: {
      title: 'Associações, cooperativas e produtoras',
      pays: 'Assinatura por faixa de perfis',
      text: 'Um painel para cuidar de muitos criadores de uma vez: inscrições em lote, os prazos da equipe e as certidões de todos em dia.',
    },
    cultureDepartments: {
      title: 'Secretarias de cultura',
      pays: 'Contrato anual',
      text: 'Mais inscrições completas, menos inabilitadas e um mapa da demanda cultural da cidade. Foco nos municípios pequenos, que precisam mostrar alcance na Política Nacional Aldir Blanc (PNAB).',
    },
    sponsors: {
      title: 'Patrocinadores e parceiros',
      pays: 'Contrato anual; parceiros, por indicação',
      text: 'Empresas encontram projetos organizados para patrocinar pela Lei Rouanet ou pelo ProAC. Depois da seleção, contabilidade para MEI, conta de empresa (PJ) e certidões, só com o clique do criador.',
    },
  } satisfies Record<OrganizationPlanId, OrganizationPlan>,
};

/** Bratura for organizations as every page names it: the landing, its own page, the footer. */
export const ORGANIZATION_PLANS_CONTENT: Record<Locale, typeof ptBR> = {
  'pt-BR': ptBR,
  en: {
    name: 'Bratura for organizations',
    seeLink: 'See Bratura for organizations',
    availability: 'Planned',
    plans: {
      associations: {
        title: 'Associations, cooperatives and producers',
        pays: 'Subscription by number of profiles',
        text: "A panel to look after many creators at once: applications in batches, the team's deadlines and everyone's certificates up to date.",
      },
      cultureDepartments: {
        title: 'City culture departments',
        pays: 'Annual contract',
        text: "More complete applications, fewer disqualified ones and a map of the city's cultural demand. Focused on small towns, which must show reach under the PNAB (the national culture funding policy).",
      },
      sponsors: {
        title: 'Sponsors and partners',
        pays: 'Annual contract; partners, per referral',
        text: 'Companies find organized projects to sponsor through the Rouanet law or ProAC (tax-incentive programs). After selection, MEI accounting, business bank accounts and certificates, only when the creator clicks.',
      },
    },
  },
};
