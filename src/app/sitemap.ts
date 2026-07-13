import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = process.env.NEXT_PUBLIC_APP_URL ?? 'https://lumasprig-wellness.vercel.app';
  return ['', '/checkout', '/privacy', '/terms'].map((path) => ({ url: `${origin}${path}` }));
}
