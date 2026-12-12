import { llmsTextFromSiteUrl } from '@/features/common/config/llms-text';

export const dynamic = 'force-static';

export function GET() {
  return new Response(llmsTextFromSiteUrl(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
