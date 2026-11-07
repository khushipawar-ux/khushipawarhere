import type { StatItem } from "@/types";

export function StatCard({ value, label }: StatItem) {
  return (
    <div className="flex flex-col gap-1 rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-5 py-4">
      <span className="font-mono text-3xl font-bold text-[var(--accent)]">{value}</span>
      <span className="text-sm text-[var(--muted)]">{label}</span>
    </div>
  );
}

