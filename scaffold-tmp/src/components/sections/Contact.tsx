import { site } from "@/data/site";
import { Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

export function Contact() {
  return (
    <section
      id="contact"
      className="py-20 px-4 sm:px-6"
      aria-label="Contact"
    >
      <div className="mx-auto max-w-3xl">
        <h2 className="text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl mb-4">
          Let&apos;s build something
        </h2>
        <p className="text-base text-[var(--muted)] mb-8 max-w-xl">
          I&apos;m looking for AI/ML and Python developer roles. If you&apos;re working on RAG, NLP, or ML in
          production, I&apos;d like to hear from you.
        </p>

        <div className="flex flex-col gap-4 mb-8">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 text-sm text-[var(--foreground)]/80 hover:text-[var(--accent)] transition-colors"
          >
            <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
            {site.email}
          </a>
          <span className="inline-flex items-center gap-2 text-sm text-[var(--muted)]">
            <MapPin className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
            {site.location}
          </span>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Send Email
          </a>
          <a
            href={site.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-5 py-2.5 text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--foreground)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
          >
            <LinkedinIcon className="h-4 w-4" />
            LinkedIn
          </a>
          <a
            href={site.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-5 py-2.5 text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--foreground)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
          >
            <GithubIcon className="h-4 w-4" />
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
