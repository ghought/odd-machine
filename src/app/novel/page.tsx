import type { Metadata } from "next";
import fs from "fs";
import path from "path";
import matter from "gray-matter";

export const metadata: Metadata = {
  title: "Novel",
  description:
    "The Weight of Light — a novel by Garrett Houghton. Literary fiction about attention, infrastructure, and the particular loneliness of fluency in a dying language.",
};

function getNovelData() {
  const raw = fs.readFileSync(
    path.join(process.cwd(), "content/novel.mdx"),
    "utf-8"
  );
  return matter(raw);
}

export default function NovelPage() {
  const { data, content } = getNovelData();

  return (
    <div className="px-6 md:px-12 py-12 md:py-20">
      <div className="max-w-2xl">
        <h1 className="font-serif text-4xl md:text-5xl tracking-tight">
          {data.title}
        </h1>
        <p className="mt-3 text-sm text-muted">{data.status}</p>

        <div className="mt-10 prose text-lg leading-relaxed">
          {content.split("\n").map((p, i) =>
            p.trim() ? <p key={i}>{p}</p> : null
          )}
        </div>

        <div className="mt-16 pt-8 border-t border-border">
          <p className="text-sm text-muted">
            For agent / editor inquiries:{" "}
            <a
              href="mailto:hello@oddmachine.com"
              className="text-accent hover:underline"
            >
              hello@oddmachine.com
            </a>
          </p>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Book",
            name: data.title,
            author: {
              "@type": "Person",
              name: "Garrett Houghton",
            },
            description: content.slice(0, 200).trim(),
          }),
        }}
      />
    </div>
  );
}
