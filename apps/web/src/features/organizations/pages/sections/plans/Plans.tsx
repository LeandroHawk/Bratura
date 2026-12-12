import type { Locale } from '@bratura/shared/primitives/external/locale/enum';
import { ButtonLink, Container, Eyebrow, Heading } from '@bratura/ui';
import { ROUTES } from '@/features/common/config/routes';
import {
  ORGANIZATION_PLAN_IDS,
  ORGANIZATION_PLANS_CONTENT,
} from '@/features/common/content/organization-plans';
import { localizedPathFromLocale } from '@/features/common/utils/locale-path';
import { PLANS_CONTENT } from './content';

/** The h1 and lead, one plan per kind of organization, then the way back for creators. */
export function Plans({ locale }: { locale: Locale }) {
  const content = PLANS_CONTENT[locale];
  const organizations = ORGANIZATION_PLANS_CONTENT[locale];
  return (
    <Container className="grid gap-12 pb-20">
      <div className="grid gap-3">
        <Heading as="h1" className="max-w-[20ch]">
          {organizations.name}
        </Heading>
        <p className="max-w-[60ch] text-lg text-muted-foreground">{content.lead}</p>
        <p className="max-w-[60ch] border-l-2 border-primary pl-4 font-semibold">
          {content.status}
        </p>
      </div>
      <p className="grid gap-1">
        <span className="font-display text-3xl leading-none font-bold sm:text-4xl">
          {content.price}
        </span>{' '}
        <span className="font-display text-muted-foreground italic">{content.priceNote}</span>
      </p>
      <ul className="grid gap-8 md:grid-cols-3 md:gap-x-10">
        {ORGANIZATION_PLAN_IDS.map((id) => {
          const plan = organizations.plans[id];
          return (
            <li key={id} className="grid content-start gap-2 border-t border-border pt-5">
              <Eyebrow as="span">{organizations.availability}</Eyebrow>
              <Heading as="h2" size="card">
                {plan.title}
              </Heading>
              <p className="font-display text-small text-muted-foreground italic">{plan.pays}</p>
              <p className="text-small">{plan.text}</p>
            </li>
          );
        })}
      </ul>
      <div className="grid justify-items-start gap-3 border-t border-border pt-6">
        <p className="font-display text-xl font-bold">{content.creatorNote}</p>
        <ButtonLink href={localizedPathFromLocale(locale, ROUTES.signUp)}>
          {content.creatorLink}
        </ButtonLink>
      </div>
    </Container>
  );
}
