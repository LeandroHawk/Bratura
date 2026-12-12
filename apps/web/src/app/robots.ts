import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/features/common/config/site';

// Crawlers that collect pages to train models stay out (docs/product.md). The ones that fetch a
// page to answer someone's question, with a link back, are allowed like a search engine.
const AI_TRAINING_CRAWLERS = [
  'GPTBot',
  'ClaudeBot',
  'anthropic-ai',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
  'Bytespider',
  'meta-externalagent',
  'Amazonbot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: AI_TRAINING_CRAWLERS, disallow: '/' },
      { userAgent: '*', allow: '/' },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
