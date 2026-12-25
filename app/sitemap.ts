import type { MetadataRoute } from 'next';
import { LEGAL, LEGAL_ISO } from '@/lib/legal';
import { SITE } from '@/lib/produto';
export default function sitemap(): MetadataRoute.Sitemap {
  return [...['', '/recursos', '/seguranca', '/contato'].map((p) => ({ url: SITE + p, priority: p ? 0.7 : 1 })), ...['/legal', ...LEGAL.map((d) => `/legal/${d.slug}`)].map((p) => ({ url: SITE + p, lastModified: LEGAL_ISO, priority: 0.3 }))];
}
