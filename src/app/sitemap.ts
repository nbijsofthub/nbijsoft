import { MetadataRoute } from 'next';
import { siteConfig } from '@/config/siteConfig';
import { servicePages } from '@/config/servicePages';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = `https://${siteConfig.website}`;

  return [
    {
      url: `${baseUrl}/`,
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...servicePages.map(({ slug }) => ({
      url: `${baseUrl}/services/${slug}/`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...(siteConfig.googleReviewUrl
      ? [{
          url: `${baseUrl}/reviews/`,
          changeFrequency: 'yearly' as const,
          priority: 0.4,
        }]
      : []),
  ];
}