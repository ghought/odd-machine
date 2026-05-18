import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Odd Machine.",
};

export default function ContactPage() {
  return (
    <div className="px-6 md:px-12 py-12 md:py-20">
      <div className="max-w-2xl">
        <h1 className="font-serif text-4xl md:text-5xl tracking-tight mb-10">
          Contact
        </h1>

        <div className="space-y-1 text-lg">
          <a
            href="mailto:hello@oddmachine.com"
            className="text-accent hover:underline"
          >
            hello@oddmachine.com
          </a>
        </div>

        <div className="mt-10 text-muted leading-relaxed">
          <p>
            For press, agent inquiries, collaborations, or general weirdness.
          </p>
        </div>
      </div>
    </div>
  );
}
