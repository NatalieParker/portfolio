type ProjectCardProps = {
  title: string;
  description: string;
  category?: string;
  stack?: string;
  contributions?: readonly string[];
  variant?: "capstone";
  illustration?: "tv" | "space" | "graph";
};

export default function ProjectCard({
  title,
  description,
  category,
  stack,
  contributions,
  variant,
  illustration,
}: ProjectCardProps) {
  return (
    <article className={variant === "capstone" ? "project-card capstone" : "project-card"}>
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
