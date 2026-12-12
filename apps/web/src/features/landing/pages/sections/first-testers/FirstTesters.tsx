import type { Locale } from '@bratura/shared/primitives/external/locale/enum';
import { Heading } from '@bratura/ui';
import { ExternalLink } from '@/features/common/components/ExternalLink';
import { SectionBand } from '@/features/landing/pages/sections/common/SectionBand';
import { SECTION_IDS } from '@/features/landing/pages/sections/common/sectionIds';
import { titleIdFromSectionId } from '@/features/landing/pages/sections/common/titleIdFromSectionId';
import { WallLabel } from '@/features/landing/pages/sections/common/WallLabel';
import { FIRST_TESTERS_CONTENT } from './content';

/** A one-colour seal used as a mask, so it takes the text colour of either theme. */
function Seal({ url, label }: { url: string; label: string }) {
  const mask = `url(${url}) center / contain no-repeat`;
  return (
    <span
      role="img"
      aria-label={label}
      className="block size-36 shrink-0 bg-foreground lg:size-44"
      style={{ mask, WebkitMask: mask }}
    />
  );
}

/** The creators who used Bratura for real, each with their seal, and how the team reached them. */
export function FirstTesters({ locale }: { locale: Locale }) {
  const content = FIRST_TESTERS_CONTENT[locale];
  return (
    <SectionBand id={SECTION_IDS.firstTesters}>
      <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
        <div className="grid content-start gap-4">
          <Heading id={titleIdFromSectionId(SECTION_IDS.firstTesters)} className="max-w-[20ch]">
            {content.title}
          </Heading>
          <p className="max-w-[46ch] text-muted-foreground">{content.lead}</p>
          <div className="mt-4 flex flex-wrap gap-6">
            {content.testers.map((tester) => (
              <Seal key={tester.name} url={tester.logoUrl} label={tester.logoLabel} />
            ))}
          </div>
        </div>
        <div className="grid max-w-[60ch] content-start gap-5">
          <ul className="grid gap-8">
            {content.testers.map((tester) => (
              <li key={tester.name} className="grid gap-2 border-l-2 border-primary pl-5">
                <WallLabel title={tester.name} medium={tester.medium}>
                  <p>{tester.text}</p>
                </WallLabel>
                <ExternalLink
                  href={tester.siteUrl}
                  hrefLang="pt-BR"
                  locale={locale}
                  className="justify-self-start"
                >
                  {tester.siteLabel}
                </ExternalLink>
              </li>
            ))}
          </ul>
          <p className="border-t border-border pt-5 text-small text-muted-foreground">
            {content.howWeMet}
          </p>
        </div>
      </div>
    </SectionBand>
  );
}
