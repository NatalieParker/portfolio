import ProjectCard from "../components/ProjectCard";
import ProjectGallery from "../components/ProjectGallery";
import { accelerationSimulator, featuredProjects, moreProjects } from "../content/projects";

function SimulatorContribution() {
  return (
    <aside className="capstone-contribution" aria-labelledby={accelerationSimulator.id}>
      <div className="project-body">
        <div className="project-overview">
          <p className="kicker">My game contribution</p>
          <h4 id={accelerationSimulator.id}>{accelerationSimulator.title}</h4>
          <p>{accelerationSimulator.description}</p>
          {accelerationSimulator.stack && (
            <p className="project-stack">{accelerationSimulator.stack.join(" · ")}</p>
          )}
          {accelerationSimulator.links && accelerationSimulator.links.length > 0 && (
            <div className="project-links">
              {accelerationSimulator.links.map(({ href, label }) => (
                <a key={href} className="button button-primary" href={href}>
                  {label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
      {accelerationSimulator.media && (
        <ProjectGallery title={accelerationSimulator.title} slides={accelerationSimulator.media} leadWith="image" />
      )}
    </aside>
  );
}

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="brand" href="#main">
            <span className="brand-mark" aria-hidden="true">NP</span>
            Natalie Parker
          </a>
          <nav aria-label="Main navigation">
            <ul className="nav-links">
              <li><a href="#work">Featured work</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#background">Background</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="wrap hero" aria-labelledby="name">
          <div>
            <p className="kicker">Software engineer · San Diego, CA</p>
            <h1 id="name">Natalie Parker</h1>
            <p className="hero-lead">
              Software | Frontend Engineer
            </p>
            <p className="hero-copy">
              I’m a UC Merced computer science and engineering graduate who enjoys
              building intuitive interfaces and understanding the systems behind
              them. I’ve worked with TypeScript and JavaScript across Angular,
              React, and Next.js, and have experience with Java, Python, SQL,
              and REST APIs.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore my work</a>
              <a className="button button-secondary" href="#contact">Get in touch</a>
            </div>
          </div>
          <div className="portrait-frame" aria-hidden="true">
            <span>NP</span>
          </div>
        </section>

        <section id="work" className="wrap section featured" aria-labelledby="work-title">
          <h2 id="work-title">Featured work</h2>
          <div className="featured-grid">
            {featuredProjects.map((project) => {
              const isCapstone = project.id === "llnl-stem-games-portal";

              return (
                <ProjectCard
                  key={project.id}
                  project={project}
                  variant={isCapstone ? "capstone" : "feature"}
                  sideContent={isCapstone ? <SimulatorContribution /> : undefined}
                />
              );
            })}
          </div>
        </section>

        <section id="projects" className="section project-band" aria-labelledby="projects-title">
          <div className="wrap">
            <h2 id="projects-title">More projects</h2>
            <div className="project-grid">
              {moreProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>

        <section id="background" className="wrap section background" aria-labelledby="background-title">
          <div>
            <h2 id="background-title">Background</h2>
            <p>
              I’m looking for an early-career software engineering role where I
              can build intuitive interfaces and deepen my skills in APIs and data.
            </p>
          </div>
          <div className="credentials">
            <article>
              <h3>University of California, Merced</h3>
              <p>B.S. in Computer Science and Engineering · May 2026</p>
            </article>
            <article>
              <h3>FACTS Summer Internship</h3>
              <p>UC Merced / CITRIS · Summer 2022</p>
              <p>
                I programmed two Raspberry Pi devices in Python to exchange data
                wirelessly for agricultural research and remote monitoring.
              </p>
            </article>
          </div>
        </section>
      </main>

      <footer id="contact" className="contact" aria-labelledby="contact-title">
        <div className="wrap">
          <h2 id="contact-title">Contact</h2>
          <p>Software engineering opportunities and collaborations</p>
        </div>
      </footer>
    </>
  );
}
