import type { SkillCategory } from "@/types";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { SkillTag } from "@/components/ui/SkillTag";

interface SkillsProps {
  skills: SkillCategory[];
}

export function Skills({ skills }: SkillsProps) {
  return (
    <SectionWrapper
      id="skills"
      title="Skills"
      subtitle="Technologies and areas I've worked with through coursework and projects."
    >
      <div className="grid gap-8 md:grid-cols-2">
        {skills.map((category) => (
          <div
            key={category.name}
            className="rounded-xl border border-border bg-surface p-6"
          >
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">
              {category.name}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <SkillTag key={skill}>{skill}</SkillTag>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
