import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Odd Machine is the studio of Garrett Houghton — building at the intersection of AI, games, fiction, and the internet.",
};

export default function AboutPage() {
  return (
    <div className="px-6 md:px-12 py-12 md:py-20">
      <div className="max-w-2xl">
        <h1 className="font-serif text-4xl md:text-5xl tracking-tight mb-10">
          About
        </h1>

        <div className="prose text-lg leading-relaxed">
          <p>
            Odd Machine is the studio of Garrett Houghton. It makes games, AI
            experiments, fiction, and web projects — usually at the point where
            two or more of those categories stop making sense as separate things.
          </p>
          <p>
            The studio is based in the United States. The work tends toward
            interactive, slightly weird, and finished. Some of it is playful.
            Some of it is serious. Most of it is both.
          </p>
          <p>
            Before Odd Machine, Garrett worked across product, engineering, and
            creative roles at places where software met storytelling. The studio
            exists because the most interesting projects kept falling between
            departments.
          </p>
          <p>
            Odd Machine is currently writing a novel, building AI-driven games,
            and shipping small internet things that don&apos;t fit anywhere else.
          </p>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-sm text-muted">
          <p>
            Get in touch:{" "}
            <a
              href="mailto:hello@oddmachine.com"
              className="text-accent hover:underline"
            >
              hello@oddmachine.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
