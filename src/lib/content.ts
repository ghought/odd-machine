import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Project } from "./types";

const worksDir = path.join(process.cwd(), "content/works");

export function getAllProjects(): Project[] {
  const files = fs.readdirSync(worksDir).filter((f) => f.endsWith(".mdx"));
  const projects = files.map((file) => {
    const raw = fs.readFileSync(path.join(worksDir, file), "utf-8");
    const { data, content } = matter(raw);
    return { ...data, content } as Project;
  });
  return projects
    .filter((p) => p.status !== "draft")
    .sort((a, b) => a.order - b.order);
}

export function getFeaturedProjects(): Project[] {
  return getAllProjects().filter((p) => p.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getAllProjects().find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const all = getAllProjects();
  const idx = all.findIndex((p) => p.slug === slug);
  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
  };
}
