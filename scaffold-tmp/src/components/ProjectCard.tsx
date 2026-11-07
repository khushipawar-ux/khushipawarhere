import type { Project } from "@/types";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="flex flex-col rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-6 gap-4 h-full">
      {/* Category + date */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
          {project.category}
        </span>
        <time className="text-xs text-[var(--muted)]">{project.date}</time>
      </div>

      {/* Title + one-liner */}
      <div>
        <h3 className="text-lg font-bold text-[var(--foreground)] leading-snug mb-1">
          {project.title}
        </h3>
        <p className="text-sm text-[var(--muted)]">{project.oneLiner}</p>
      </div>

      {/* Story */}
      <div className="flex flex-col gap-3 flex-1">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)] mb-1">
            Why
          </p>
          <p className="text-sm text-[var(--foreground)]/80">{project.why}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)] mb-1">
            What
          </p>
          <p className="text-sm text-[var(--foreground)]/80">{project.what}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)] mb-1">
            How
          </p>
          <p className="text-sm text-[var(--foreground)]/80">{project.how}</p>
        </div>
      </div>

      {/* Stack chips */}
      <div className="flex flex-wrap gap-1.5">
        {project.stack.map((s) => (
          <span
            key={s}
            className="rounded-full border border-[var(--border)] bg-[var(--muted-bg)] px-2.5 py-0.5 text-xs text-[var(--foreground)]/70"
          >
            {s}
          </span>
        ))}
      </div>

      {/* Buttons */}
      <div className="flex flex-wrap gap-2 pt-1">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent)] px-3 py-1.5 text-xs font-medium text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            View Live
          </a>
        )}
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--foreground)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            GitHub
          </a>
        )}
      </div>
    </article>
  );
}
