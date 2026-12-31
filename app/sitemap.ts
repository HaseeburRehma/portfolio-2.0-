import type { MetadataRoute } from 'next';
import { GENERAL_INFO, PROJECTS } from '@/lib/data';

export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date();
    return [
        { url: GENERAL_INFO.siteUrl, lastModified, changeFrequency: 'monthly', priority: 1 },
        ...PROJECTS.map((project) => ({
            url: `${GENERAL_INFO.siteUrl}/projects/${project.slug}`,
            lastModified,
            changeFrequency: 'yearly' as const,
            priority: 0.7,
        })),
    ];
}
