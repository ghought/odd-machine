import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllProjects, getProjectBySlug, getAdjacentProjects } from "@/lib/content";
import { ProjectImage } from "@/components/ProjectImage";

const TYPE_LABELS: Record<string, string> = {
  game: "Game",
  ai: "AI",
  fiction: "Fiction",
  web: "Web",
  other: "Other",
};

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  return params.then(({ slug }) => {
    const project = getProjectBySlug(slug);
    if (!project) return { title: "Not Found" };
    return {
      title: project.title,
      description: project.content.slice(0, 160).trim(),
      openGraph: {
        title: `${project.title} — Odd Machine`,
        description: project.content.slice(0, 160).trim(),
        images: [project.heroImage],
      },
    };
  });
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(slug);

  return (
    <article className="px-6 md:px-12 py-12 md:py-20">
      <div className="mb-8">
        <h1 className="font-serif text-4xl md:text-5xl tracking-tight">
          {project.title}
        </h1>
        <div className="flex items-center gap-4 mt-3 text-sm text-muted">
          <span>{project.year}</span>
          <span>{TYPE_LABELS[project.type]}</span>
        </div>
      </div>

      <div className="relative aspect-[16/10] bg-surface mb-10 overflow-hidden">
        <ProjectImage
          src={project.heroImage}
          alt={project.heroImageAlt}
          title={project.title}
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
      </div>

      <div className="max-w-2xl">
        <div className="prose text-lg leading-relaxed">
          {project.content.split("\n").map((p, i) =>
            p.trim() ? <p key={i}>{p}</p> : null
          )}
        </div>

        {project.externalUrl && (
          <a
            href={project.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 text-sm border border-foreground px-5 py-2.5 hover:bg-foreground hover:text-background transition-colors"
          >
            Visit project &rarr;
          </a>
        )}

        {project.press && project.press.length > 0 && (
          <div className="mt-12 pt-8 border-t border-border">
            <h2 className="font-serif text-lg mb-4">Press</h2>
            <ul className="space-y-2">
              {project.press.map((item, i) => (
                <li key={i} className="text-sm">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline"
                  >
                    {item.title}
                  </a>
                  <span className="text-muted"> — {item.publication}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <nav className="mt-16 pt-8 border-t border-border flex justify-between items-center">
        <div>
          {prev && (
            <Link
              href={`/works/${prev.slug}`}
              className="text-sm text-muted hover:text-foreground transition-colors"
            >
              &larr; {prev.title}
            </Link>
          )}
        </div>
        <Link
          href="/works"
          className="text-sm text-muted hover:text-foreground transition-colors"
        >
          All works
        </Link>
        <div>
          {next && (
            <Link
              href={`/works/${next.slug}`}
              className="text-sm text-muted hover:text-foreground transition-colors"
            >
              {next.title} &rarr;
            </Link>
          )}
        </div>
      </nav>
    </article>
  );
}
