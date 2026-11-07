import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      <p className="font-mono text-6xl font-bold text-[var(--accent)] mb-4">404</p>
      <h1 className="text-2xl font-bold text-[var(--foreground)] mb-2">Page not found</h1>
      <p className="text-[var(--muted)] mb-8">
        This page doesn&apos;t exist. Try the homepage.
      </p>
      <Link
        href="/"
        className="rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)] transition-colors"
      >
        Go home
      </Link>
    </div>
  );
}

