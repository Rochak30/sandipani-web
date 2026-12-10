import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/how-it-works/', '/levels/', '/about/', '/download/', '/support/', '/privacy/', '/terms/'].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: site.legalUpdated,
  }));
}
