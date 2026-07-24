import type { Experience } from "@/types";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { TimelineItem } from "@/components/ui/TimelineItem";

interface ExperienceSectionProps {
  experience: Experience[];
}

export function ExperienceSection({ experience }: ExperienceSectionProps) {
  return (
    <SectionWrapper
      id="experience"
      title="Experience"
      subtitle="Internships, research, leadership, and other hands-on experience."
    >
      <div>
        {experience.map((item, index) => (
          <TimelineItem
            key={item.id}
            experience={item}
            isLast={index === experience.length - 1}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
