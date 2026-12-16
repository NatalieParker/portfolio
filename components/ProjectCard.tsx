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
  const isCapstone = variant === "capstone";
  const staticContributions = isCapstone || project.expandContributionsOnDesktop;
  const contributionTitle = isCapstone ? "My portal contributions" : "My contribution";
  const contributionList = contributions && (
    <ul>
      {contributions.map((contribution) => (
        <li key={contribution}>{contribution}</li>
      ))}
    </ul>
  );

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
          {links && links.length > 0 && (
            <div className="project-links">
              {links.map(({ href, label }) => (
                <a key={href} className="button button-primary" href={href}>
                  {label}
                </a>
              ))}
            </div>
          )}
        </div>
        {contributionList && (
          <>
            {staticContributions && (
              <div className="project-contributions contributions-desktop">
                <h4 className="contributions-heading">{contributionTitle}</h4>
                {contributionList}
              </div>
            )}
            <details
              className={staticContributions ? "project-contributions contributions-mobile" : "project-contributions"}
              open={variant !== undefined}
            >
              <summary>{contributionTitle}</summary>
              {contributionList}
            </details>
          </>
        )}
      </div>
      {project.media && (
        <ProjectGallery
          title={title}
          slides={project.media}
          leadWith={isCapstone ? "video" : undefined}
          scrollImages={isCapstone}
        />
      )}
      {sideContent}
    </article>
  );
}
