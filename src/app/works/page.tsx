import type { Metadata } from "next";
import { getAllProjects } from "@/lib/content";
import { WorksGrid } from "./WorksGrid";

export const metadata: Metadata = {
  title: "Works",
  description:
    "Games, AI experiments, fiction, and web projects from Odd Machine.",
};

export default function WorksPage() {
  const projects = getAllProjects();

  return (
    <div className="px-6 md:px-12 py-12 md:py-20">
      <h1 className="font-serif text-4xl md:text-5xl tracking-tight mb-12">
        Works
      </h1>
      <WorksGrid projects={projects} />
    </div>
  );
}
