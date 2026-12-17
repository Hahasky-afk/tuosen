import type { APIRoute } from 'astro';
import { absoluteUrl } from '../lib/site';

const agents = ['Googlebot', 'GPTBot', 'OAI-SearchBot', 'PerplexityBot', 'ClaudeBot', '*'];

export const GET: APIRoute = () => {
  const groups = agents.map(agent => `User-agent: ${agent}\nAllow: /`);
  return new Response(`${groups.join('\n\n')}\n\nSitemap: ${absoluteUrl('/sitemap.xml')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
