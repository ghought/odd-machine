import type { MetadataRoute } from "next";
import { getAllProjects } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://oddmachine.com";
  const projects = getAllProjects();

  const projectUrls = projects.map((p) => ({
    url: `${base}/works/${p.slug}`,
    lastModified: new Date(),
  }));

  return [
    { url: base, lastModified: new Date() },
    { url: `${base}/works`, lastModified: new Date() },
    { url: `${base}/novel`, lastModified: new Date() },
    { url: `${base}/about`, lastModified: new Date() },
    { url: `${base}/notes`, lastModified: new Date() },
    { url: `${base}/contact`, lastModified: new Date() },
    ...projectUrls,
  ];
}
