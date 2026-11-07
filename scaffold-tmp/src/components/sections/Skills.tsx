"use client";

import { useState } from "react";
import { skills, currentlyLearning, workStyle } from "@/data/skills";
import { SectionHeading } from "@/components/SectionHeading";

const ALL = "All";
const filterCategories = [ALL, "Languages", "AI/ML", "Backend", "Data", "Cloud & Tools"];

export function Skills() {
  const [active, setActive] = useState(ALL);

  const filtered =
    active === ALL ? skills : skills.filter((g) => {
      if (active === "Backend") return g.category === "Backend";
      if (active === "Cloud & Tools") return g.category === "Cloud & Tools";
      return g.category === active;
    });

  return (
    <section
      id="skills"
      className="py-20 px-4 sm:px-6"
      aria-label="Tech Stack"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Tech Stack" />

        {/* Filter tabs */}
        <div
          className="flex flex-wrap gap-2 mb-10"
          role="tablist"
          aria-label="Filter skills by category"
        >
          {filterCategories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={active === cat}
              onClick={() => setActive(cat)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)] ${
                active === cat
                  ? "bg-[var(--accent)] text-white"
                  : "border border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--foreground)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skill groups */}
        <div className="flex flex-col gap-8">
          {filtered.map((group) => (
            <div key={group.category}>
              <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[var(--border)] bg-[var(--muted-bg)] px-3 py-1 text-sm text-[var(--foreground)]/80"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Currently learning */}
        <div className="mt-10 rounded-2xl border border-[var(--accent)]/30 bg-[var(--accent)]/5 p-5">
          <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
            Currently Learning
          </h3>
          <div className="flex flex-wrap gap-2">
            {currentlyLearning.map((item) => (
              <span
                key={item}
                className="rounded-full border border-[var(--accent)]/40 px-3 py-1 text-sm text-[var(--accent)]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* How I work */}
        <div className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5">
          <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
            How I Work
          </h3>
          <div className="flex flex-wrap gap-2">
            {workStyle.map((item) => (
              <span
                key={item}
                className="rounded-full border border-[var(--border)] bg-[var(--muted-bg)] px-3 py-1 text-sm text-[var(--foreground)]/80"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

