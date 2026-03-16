import { MetadataRoute } from 'next';
import connectDB from '@/lib/db';
import { Project, TeamMember, Page } from '@/models';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';

    let dbConnected = false;
    try {
        await connectDB();
        dbConnected = true;
    } catch (e) {
        console.warn("Could not connect to database for sitemap generation. Generating static sitemap only.");
    }

    // Static routes
    const staticRoutes = [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'daily' as const,
            priority: 1,
        },
        {
            url: `${baseUrl}/projects`,
            lastModified: new Date(),
            changeFrequency: 'weekly' as const,
            priority: 0.9,
        },
        {
            url: `${baseUrl}/team`,
            lastModified: new Date(),
            changeFrequency: 'weekly' as const,
            priority: 0.8,
        },
        {
            url: `${baseUrl}/book-lead`,
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: 0.8,
        },
    ];

    let projectRoutes: any[] = [];
    let pageRoutes: any[] = [];

    if (dbConnected) {
        try {
            // Dynamic practice areas
            const projects = await Project.find({ showOnHome: true }).lean();
            projectRoutes = projects.map((area: any) => ({
                url: `${baseUrl}/projects/${area.slug}`,
                lastModified: new Date(area.updatedAt || Date.now()),
                changeFrequency: 'monthly' as const,
                priority: 0.7,
            }));

            // Dynamic pages
            const pages = await Page.find({ isPublished: true }).lean();
            pageRoutes = pages.map((page: any) => ({
                url: `${baseUrl}/${page.slug}`,
                lastModified: new Date(page.updatedAt || Date.now()),
                changeFrequency: 'monthly' as const,
                priority: 0.5,
            }));
        } catch (e) {
            console.warn("Failed to fetch dynamic routes for sitemap.", e);
        }
    }

    return [...staticRoutes, ...projectRoutes, ...pageRoutes];
}
