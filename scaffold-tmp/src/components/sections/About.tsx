import { site } from "@/data/site";
import { SectionHeading } from "@/components/SectionHeading";

export function About() {
  return (
    <section
      id="about"
      className="py-20 px-4 sm:px-6"
      aria-label="About Me"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHeading title="About Me" />
        <p className="text-base leading-relaxed text-[var(--foreground)]/80 sm:text-lg">
          I&apos;m an AI/ML engineer and Python developer from Pune. I studied Computer Engineering at SPPU,
          graduating in 2025 with a CGPA of 8.4, and I&apos;ve spent the last couple of years learning by
          building: four internships and five end-to-end projects. At Thynk Technology India I worked on
          production AI systems, from multilingual voice features to LLM-powered backends. I like the part of
          ML that starts after the notebook: making models reliable, explainable, and easy to call from an API.
          I was also elected College President of the Students Committee, leading initiatives across a 200+
          student body. Right now I&apos;m learning JavaScript and Next.js so I can build AI products end to end.
        </p>
      </div>
    </section>
  );
}

