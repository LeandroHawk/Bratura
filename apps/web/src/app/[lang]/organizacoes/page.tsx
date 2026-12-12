import type { Metadata } from 'next';
import { ROUTES } from '@/features/common/config/routes';
import { pageMetadataFromLocale } from '@/features/common/config/site-metadata';
import { localeFromParams } from '@/features/common/utils/locale-from-params';
import { OrganizationsPage } from '@/features/organizations/pages/Organizations.page';
import { ORGANIZATION_PLANS_CONTENT } from '@/features/common/content/organization-plans';

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/organizacoes'>): Promise<Metadata> {
  const locale = await localeFromParams(params);
  return pageMetadataFromLocale(locale, {
    path: ROUTES.forOrganizations,
    title: ORGANIZATION_PLANS_CONTENT[locale].name,
  });
}

export default async function Page({ params }: PageProps<'/[lang]/organizacoes'>) {
  return <OrganizationsPage locale={await localeFromParams(params)} />;
}
