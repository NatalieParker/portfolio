"use client";

import { useMemo, useState } from "react";
import type { Project } from "@/types";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { cn } from "@/lib/utils";

interface ProjectsProps {
  projects: Project[];
}

const filters = [
  { id: "all", label: "All" },
  { id: "software", label: "Software" },
  { id: "game", label: "Games" },
  { id: "mobile", label: "Mobile" },
] as const;

type FilterId = (typeof filters)[number]["id"];

export function Projects({ projects }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return projects;
    return projects.filter((project) => project.category === activeFilter);
  }, [projects, activeFilter]);

  return (
    <SectionWrapper
      id="projects"
      title="Projects"
      subtitle="Selected work from coursework, personal builds, and team collaborations."
    >
      <div className="mb-8 flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter.id}
            type="button"
            onClick={() => setActiveFilter(filter.id)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-all",
              activeFilter === filter.id
                ? "border-primary bg-primary/10 text-primary"
                : "border-border bg-surface text-muted hover:border-primary/40 hover:text-foreground",
            )}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </SectionWrapper>
  );
}
