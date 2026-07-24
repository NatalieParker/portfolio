import type { Experience } from "@/types";
import { formatDateRange } from "@/lib/utils";

interface TimelineItemProps {
  experience: Experience;
  isLast?: boolean;
}

export function TimelineItem({ experience, isLast = false }: TimelineItemProps) {
  return (
    <div className="relative flex gap-6 pb-10">
      {!isLast && (
        <div className="absolute left-[7px] top-3 h-full w-px bg-border" />
      )}

      <div className="relative z-10 mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full border-2 border-primary bg-background" />

      <div className="min-w-0 flex-1">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              {experience.role}
            </h3>
            <p className="text-primary">
              {experience.company} · {experience.location}
            </p>
          </div>
          <p className="shrink-0 text-sm font-mono text-muted">
            {formatDateRange(experience.startDate, experience.endDate)}
          </p>
        </div>

        <ul className="mt-4 space-y-2">
          {experience.bullets.map((bullet) => (
            <li
              key={bullet}
              className="flex gap-2 text-sm leading-relaxed text-muted"
            >
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-secondary" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
