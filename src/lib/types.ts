export type ProjectType = "game" | "ai" | "fiction" | "web" | "other";
export type ProjectStatus = "live" | "draft" | "archive";

export interface PressItem {
  title: string;
  publication: string;
  url: string;
}

export interface Project {
  title: string;
  slug: string;
  year: number;
  type: ProjectType;
  status: ProjectStatus;
  featured: boolean;
  heroImage: string;
  heroImageAlt: string;
  externalUrl?: string;
  press?: PressItem[];
  order: number;
  content: string;
}
