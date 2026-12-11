import type { ReactNode } from "react";

type ProjectCardProps = {
  title: string;
  description: string;
  category?: string;
  stack?: string;
  contributions?: readonly string[];
  variant?: "capstone";
  illustration?: "tv" | "space" | "graph";
  preview?: ReactNode;
  demoUrl?: string;
};

export default function ProjectCard({
  title,
  description,
  category,
  stack,
  contributions,
  variant,
  illustration,
  preview,
  demoUrl,
}: ProjectCardProps) {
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
        {stack && <p className="project-stack">{stack}</p>}
        {demoUrl && (
          <a className="button button-primary project-demo" href={demoUrl}>
            Open live demo
          </a>
        )}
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
