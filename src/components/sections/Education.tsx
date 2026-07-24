import type { Education } from "@/types";
import { GraduationCap } from "lucide-react";
import { SectionWrapper } from "@/components/layout/SectionWrapper";

interface EducationSectionProps {
  education: Education;
}

export function EducationSection({ education }: EducationSectionProps) {
  return (
    <SectionWrapper
      id="education"
      title="Education"
      subtitle="Academic background and relevant highlights."
    >
      <div className="rounded-xl border border-border bg-surface p-8">
        <div className="flex items-start gap-4">
          <div className="rounded-lg bg-primary/10 p-3 text-primary">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-foreground">
              {education.school}
            </h3>
            <p className="mt-1 text-primary">{education.degree}</p>
            <p className="mt-1 text-sm font-mono text-muted">
              Graduation: {education.graduationDate}
            </p>
          </div>
        </div>

        <ul className="mt-6 space-y-2">
          {education.details.map((detail) => (
            <li
              key={detail}
              className="flex gap-2 text-sm leading-relaxed text-muted"
            >
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-secondary" />
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </SectionWrapper>
  );
}
