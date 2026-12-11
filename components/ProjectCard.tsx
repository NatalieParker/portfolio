import type { ReactNode } from "react";
import type { Project } from "../content/projects";
import ProjectGallery from "./ProjectGallery";

type ProjectCardProps = {
  project: Project;
  variant?: "capstone" | "feature";
  sideContent?: ReactNode;
};

export default function ProjectCard({ project, variant, sideContent }: ProjectCardProps) {
  const { title, description, category, stack, contributions, illustration, links } = project;

  return (
    <article className={variant ? `project-card ${variant}` : "project-card"}>
      {illustration && (
        <div className={`project-art art-${illustration}`} aria-hidden="true">
          <span />
        </div>
      )}
      <div className="project-body">
        <div className="project-overview">
          {category && <p className="kicker">{category}</p>}
          <h3>{title}</h3>
          <p>{description}</p>
          {stack && <p className="project-stack">{stack.join(" · ")}</p>}
          {links?.map(({ href, label }) => (
            <a key={href} className="button button-primary project-demo" href={href}>
              {label}
            </a>
          ))}
        </div>
        {contributions && (
          <details open={variant !== undefined}>
            <summary>{variant === "capstone" ? "My portal contributions" : "My contribution"}</summary>
            <ul>
              {contributions.map((contribution) => (
                <li key={contribution}>{contribution}</li>
              ))}
            </ul>
          </details>
        )}
      </div>
      {project.media && (
        <ProjectGallery title={title} slides={project.media} leadWith={variant === "capstone" ? "video" : undefined} />
      )}
      {sideContent}
    </article>
  );
}
