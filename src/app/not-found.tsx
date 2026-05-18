import Link from "next/link";

export default function NotFound() {
  return (
    <div className="px-6 md:px-12 py-24 md:py-32 flex-1 flex flex-col justify-center">
      <div className="max-w-lg">
        <h1 className="font-serif text-5xl md:text-6xl tracking-tight mb-4">
          404
        </h1>
        <p className="text-muted text-lg mb-8">
          This page doesn&apos;t exist. It might have once, or it might never
          have. Either way, it&apos;s not here now.
        </p>
        <Link
          href="/"
          className="text-sm border border-foreground px-5 py-2.5 hover:bg-foreground hover:text-background transition-colors"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
