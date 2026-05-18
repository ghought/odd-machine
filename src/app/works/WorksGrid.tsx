"use client";

import { useState } from "react";
import type { Project, ProjectType } from "@/lib/types";
import { ProjectCard } from "@/components/ProjectCard";

const FILTERS: { label: string; value: ProjectType | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Games", value: "game" },
  { label: "AI", value: "ai" },
  { label: "Fiction", value: "fiction" },
  { label: "Web", value: "web" },
  { label: "Other", value: "other" },
];

export function WorksGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<ProjectType | "all">("all");

  const filtered =
    filter === "all" ? projects : projects.filter((p) => p.type === filter);

  return (
    <>
      <div className="flex flex-wrap gap-3 mb-10">
        {FILTERS.map(({ label, value }) => (
          <button
            key={value}
            onClick={() => setFilter(value)}
            className={`text-sm px-3 py-1.5 border transition-colors ${
              filter === value
                ? "border-foreground bg-foreground text-background"
                : "border-border text-muted hover:border-foreground hover:text-foreground"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
        {filtered.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-muted py-12">No projects in this category yet.</p>
      )}
    </>
  );
}
