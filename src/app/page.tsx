import Link from "next/link";
import { getFeaturedProjects } from "@/lib/content";
import { ProjectCard } from "@/components/ProjectCard";

export default function Home() {
  const featured = getFeaturedProjects();

  return (
    <div className="px-6 md:px-12">
      <section className="py-16 md:py-24">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-tight">
          Odd Machine
        </h1>
        <p className="mt-4 text-muted text-lg">A studio.</p>
      </section>

      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
          {featured.map((project, i) => (
            <div
              key={project.slug}
              className={
                i === 0 || i === featured.length - 1
                  ? "md:col-span-2"
                  : ""
              }
            >
              <ProjectCard
                project={project}
                index={i}
                featured={i === 0 || i === featured.length - 1}
              />
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 md:py-32 flex flex-col md:flex-row justify-between items-start gap-12">
        <Link
          href="/works"
          className="text-lg font-serif hover:text-accent transition-colors"
        >
          All works &rarr;
        </Link>
        <div className="max-w-md">
          <p className="font-serif text-xl mb-3">Notes from Odd Machine</p>
          <p className="text-muted text-sm mb-4">
            Occasional, sometimes good.
          </p>
          <a
            href="https://oddmachine.substack.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-sm border border-foreground px-5 py-2.5 hover:bg-foreground hover:text-background transition-colors"
          >
            Subscribe on Substack
          </a>
        </div>
      </section>
    </div>
  );
}
