import { education } from "@/data/education";
import { certifications } from "@/data/certifications";
import { SectionHeading } from "@/components/SectionHeading";
import { GraduationCap, Award, ExternalLink } from "lucide-react";

export function Education() {
  return (
    <section
      id="education"
      className="py-20 px-4 sm:px-6 bg-[var(--muted-bg)]"
      aria-label="Education and Certifications"
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeading title="Education" />

        <div className="flex flex-col gap-6 mb-16">
          {education.map((ed) => (
            <article
              key={ed.degree}
              className="flex gap-4 rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-6"
            >
              <div className="mt-0.5 shrink-0">
                <GraduationCap
                  className="h-6 w-6 text-[var(--accent)]"
                  aria-hidden="true"
                />
              </div>
              <div>
                <h3 className="font-bold text-[var(--foreground)]">{ed.degree}</h3>
                <p className="text-sm text-[var(--muted)] mt-0.5">{ed.institution}</p>
                <div className="mt-2 flex flex-wrap gap-3 text-sm">
                  <span className="text-[var(--foreground)]/70">{ed.period}</span>
                  <span className="font-semibold text-[var(--accent)]">{ed.grade}</span>
                  <span className="text-[var(--muted)]">{ed.distinction}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Certifications */}
        <SectionHeading title="Certifications" />
        <div className="flex flex-col gap-4">
          {certifications.map((cert) => (
            <article
              key={cert.title}
              className="flex items-start gap-4 rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-5"
            >
              <div className="mt-0.5 shrink-0">
                <Award
                  className="h-5 w-5 text-[var(--accent)]"
                  aria-hidden="true"
                />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-[var(--foreground)] text-sm">
                  {cert.title}
                </h3>
                <p className="text-xs text-[var(--muted)] mt-0.5">{cert.issuer}</p>
              </div>
              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-[var(--accent)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                  aria-label={`View credential for ${cert.title}`}
                >
                  View Credential
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

