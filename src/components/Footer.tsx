import Link from "next/link";

export function Footer() {
  return (
    <footer className="px-6 md:px-12 py-12 mt-24 border-t border-border">
      <div className="flex flex-col md:flex-row justify-between gap-6 text-sm text-muted">
        <div>
          <Link
            href="/"
            className="font-serif text-foreground text-lg hover:text-accent transition-colors"
          >
            Odd Machine
          </Link>
          <p className="mt-1">A studio.</p>
        </div>
        <div className="flex gap-8">
          <Link href="/works" className="hover:text-foreground transition-colors">
            Works
          </Link>
          <Link href="/novel" className="hover:text-foreground transition-colors">
            Novel
          </Link>
          <Link href="/about" className="hover:text-foreground transition-colors">
            About
          </Link>
          <Link href="/contact" className="hover:text-foreground transition-colors">
            Contact
          </Link>
        </div>
      </div>
      <p className="text-xs text-muted mt-8">
        &copy; {new Date().getFullYear()} Odd Machine
      </p>
    </footer>
  );
}
