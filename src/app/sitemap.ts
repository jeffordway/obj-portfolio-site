import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/sanity/queries";
import { siteConfig } from "@/lib/site";

// Builds /sitemap.xml: the list of every page we want search engines to find.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url;

  // Pages that always exist
  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${baseUrl}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/contact`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${baseUrl}/privacy-policy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${baseUrl}/terms`, changeFrequency: "yearly", priority: 0.2 },
  ];

  // One page per project. The date only goes in when the project has one,
  // because a made-up "today" date teaches search engines to ignore it.
  const projects = await getProjects();
  const projectPages: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${baseUrl}/projects/${project.slug.current}`,
    ...(project.date && { lastModified: new Date(project.date) }),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...staticPages, ...projectPages];
}
