import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { alternates, pagePairs } from '@/lib/routeMap';


export default function sitemap(): MetadataRoute.Sitemap {
  const priorityFor = (path: string) => {
    if (path === '/' || /^\/[a-z]{2}$/.test(path)) return 1;
    if (path.includes('book') || path.includes('dat-xe') || path.includes('gia') || path.includes('rates')) return 0.9;
    if (path.split('/').filter(Boolean).length <= (/^\/[a-z]{2}\//.test(path) ? 2 : 1)) return 0.8;
    return 0.7;
  };

  const absolute = (path: string) => site.url + (path === '/' ? '' : path);
  return pagePairs.flatMap((pair) => {
    const links = Object.entries(alternates(pair.vi));
    const languages = Object.fromEntries(links.map(([lang, path]) => [lang, absolute(path)]));
    return links.filter(([lang]) => lang !== 'x-default').map(([, path]) => ({
      url: absolute(path),
      ...(pair.updated ? { lastModified: pair.updated } : {}),
      changeFrequency: 'monthly' as const,
      priority: priorityFor(path),
      alternates: { languages },
    }));
  });
}
