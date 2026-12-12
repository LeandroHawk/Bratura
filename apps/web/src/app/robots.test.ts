import { expect, test } from 'vitest';
import robots from './robots';

const rules = [robots().rules].flat();
const blocked = rules.filter((rule) => rule.disallow === '/').flatMap((rule) => rule.userAgent);

test.each(['GPTBot', 'ClaudeBot', 'Google-Extended', 'CCBot'])(
  'the training crawler %s stays out',
  (agent) => {
    expect(blocked).toContain(agent);
  },
);

test.each(['OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot'])(
  'the crawler %s, fetching a page to answer someone, is let in',
  (agent) => {
    expect(blocked).not.toContain(agent);
  },
);

test('everyone else is allowed and pointed at the sitemap', () => {
  expect(rules).toContainEqual({ userAgent: '*', allow: '/' });
  expect(robots().sitemap).toMatch(/\/sitemap\.xml$/);
});
