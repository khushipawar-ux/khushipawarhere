import { experience } from "@/data/experience";
import { ExperienceCard } from "@/components/ExperienceItem";
import { SectionHeading } from "@/components/SectionHeading";

export function Experience() {
  return (
    <section
      id="experience"
      className="py-20 px-4 sm:px-6 bg-[var(--muted-bg)]"
      aria-label="Experience"
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          title="Experience"
          subtitle="Four internships across ML engineering, data science, data visualization, and automation."
        />

        <div className="flex flex-col gap-10">
          {experience.map((item) => (
            <ExperienceCard key={`${item.company}-${item.period}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

