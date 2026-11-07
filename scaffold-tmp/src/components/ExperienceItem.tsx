import type { ExperienceItem } from "@/types";
import { MapPin, Calendar } from "lucide-react";

interface ExperienceItemProps {
  item: ExperienceItem;
}

export function ExperienceCard({ item }: ExperienceItemProps) {
  return (
    <article className="relative pl-8 before:absolute before:left-2 before:top-2 before:h-full before:w-px before:bg-[var(--border)]">
      {/* Dot */}
      <span
        aria-hidden="true"
        className="absolute left-0 top-2 h-4 w-4 rounded-full border-2 border-[var(--accent)] bg-[var(--background)]"
      />

      <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
        <div>
          <h3 className="text-base font-bold text-[var(--foreground)]">{item.role}</h3>
          <p className="text-sm font-medium text-[var(--accent)]">{item.company}</p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="inline-flex items-center gap-1 text-xs text-[var(--muted)]">
            <Calendar className="h-3 w-3" aria-hidden="true" />
            {item.period}
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-[var(--muted)]">
            <MapPin className="h-3 w-3" aria-hidden="true" />
            {item.location}
          </span>
        </div>
      </div>

      <ul className="flex flex-col gap-2">
        {item.bullets.map((b, i) => (
          <li key={i} className="flex gap-2 text-sm text-[var(--foreground)]/80">
            <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
            {b}
          </li>
        ))}
      </ul>
    </article>
  );
}

