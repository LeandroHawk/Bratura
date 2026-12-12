import type { Locale } from '@bratura/shared/primitives/external/locale/enum';
import { PageShell } from '@/features/common/components/layout/PageShell';
import { ROUTES } from '@/features/common/config/routes';
import { Plans } from './sections/plans/Plans';

export function OrganizationsPage({ locale }: { locale: Locale }) {
  return (
    <PageShell locale={locale} path={ROUTES.forOrganizations}>
      <Plans locale={locale} />
    </PageShell>
  );
}
