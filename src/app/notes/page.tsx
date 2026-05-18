import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Notes",
  description:
    "Occasional writing from Odd Machine. Dispatches on AI, games, fiction, and internet projects.",
};

export default function NotesPage() {
  return (
    <div className="px-6 md:px-12 py-12 md:py-20">
      <div className="max-w-2xl">
        <h1 className="font-serif text-4xl md:text-5xl tracking-tight mb-4">
          Notes
        </h1>
        <p className="text-muted text-lg mb-10">
          Occasional writing on AI, games, fiction, and whatever else. Published
          on Substack.
        </p>

        <a
          href="https://oddmachine.substack.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-sm border border-foreground px-5 py-2.5 hover:bg-foreground hover:text-background transition-colors"
        >
          Read on Substack &rarr;
        </a>

        <div className="mt-16 pt-8 border-t border-border">
          <p className="font-serif text-xl mb-3">Subscribe</p>
          <p className="text-muted text-sm mb-6">
            Occasional, sometimes good. No spam, no algorithm.
          </p>
          <a
            href="https://oddmachine.substack.com/subscribe"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-sm bg-foreground text-background px-5 py-2.5 hover:opacity-80 transition-opacity"
          >
            Subscribe on Substack
          </a>
        </div>
      </div>
    </div>
  );
}
