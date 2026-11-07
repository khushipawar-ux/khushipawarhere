import { site } from "@/data/site";
import { Mail } from "lucide-react";

interface ClosingBannerProps {
  onContactClick?: () => void;
}

export function ClosingBanner() {
  return (
    <section
      className="py-20 px-4 sm:px-6 bg-[var(--accent)]/5 border-y border-[var(--accent)]/20"
      aria-label="Closing banner"
    >
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-3xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-4xl md:text-5xl mb-8">
          {site.closingBanner.text}
        </p>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--accent-hover)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          {site.closingBanner.cta}
        </a>
      </div>
    </section>
  );
}

