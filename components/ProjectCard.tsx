import type { ReactNode } from "react";
import type { Project } from "../content/projects";

type ProjectCardProps = {
  project: Project;
  variant?: "capstone";
  preview?: ReactNode;
};

export default function ProjectCard({ project, variant, preview }: ProjectCardProps) {
  const { title, description, category, stack, contributions, illustration, links } = project;

  return (
    <article className={variant === "capstone" ? "project-card capstone" : "project-card"}>
      {preview}
      {illustration && (
        <div className={`project-art art-${illustration}`} aria-hidden="true">
          <span />
        </div>
      )}
      <div className="project-body">
        {category && <p className="kicker">{category}</p>}
        <h3>{title}</h3>
        <p>{description}</p>
        {stack && <p className="project-stack">{stack.join(" · ")}</p>}
        {links?.map(({ href, label }) => (
          <a key={href} className="button button-primary project-demo" href={href}>
            {label}
          </a>
        ))}
        {contributions && (
          <details>
            <summary>My contribution</summary>
            <ul>
              {contributions.map((contribution) => (
                <li key={contribution}>{contribution}</li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </article>
  );
}
