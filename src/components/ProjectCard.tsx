"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Project } from "@/lib/types";
import { ProjectImage } from "./ProjectImage";

const TYPE_LABELS: Record<string, string> = {
  game: "Game",
  ai: "AI",
  fiction: "Fiction",
  web: "Web",
  other: "Other",
};

export function ProjectCard({
  project,
  index,
  featured = false,
}: {
  project: Project;
  index: number;
  featured?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
    >
      <Link
        href={`/works/${project.slug}`}
        className="group block"
      >
        <div
          className={`relative overflow-hidden bg-surface ${
            featured ? "aspect-[16/10]" : "aspect-[3/2]"
          }`}
        >
          <ProjectImage
            src={project.heroImage}
            alt={project.heroImageAlt}
            title={project.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            sizes={featured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
          />
        </div>
        <div className="mt-3 flex items-baseline justify-between gap-4">
          <h3 className="font-serif text-lg md:text-xl group-hover:text-accent transition-colors">
            {project.title}
          </h3>
          <div className="flex items-center gap-3 text-sm text-muted shrink-0">
            <span>{TYPE_LABELS[project.type]}</span>
            <span>{project.year}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
