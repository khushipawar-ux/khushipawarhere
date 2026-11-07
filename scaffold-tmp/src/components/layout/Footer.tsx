import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] py-8 text-center">
      <p className="text-sm text-[var(--muted)]">
        © 2026 {site.name}. Built with Next.js and Tailwind CSS.
      </p>
    </footer>
  );
}

