import MotionReplay from "../components/MotionReplay";
import ProjectCard from "../components/ProjectCard";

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
              Frontend engineer.<br />Building toward full-stack.
            </p>
            <p className="hero-copy">
              I’m a UC Merced computer science and engineering graduate. My work
              spans web tools for merchants, an Android loyalty app, and a physics
              game you control with your phone.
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
            <ProjectCard
              variant="capstone"
              preview={<MotionReplay />}
              demoUrl="https://stemgames.online/games/human-motion"
              category="Collaborative LLNL capstone"
              title="Acceleration Simulator"
              description="I developed a browser-based physics game that pairs a phone with a desktop session and visualizes the phone’s motion in real time."
              stack="React · Next.js · Supabase Realtime · Chart.js"
              contributions={[
                "Built QR pairing and real-time sensor interactions.",
                "Implemented authenticated save and load flows, integrated messaging between the game and portal, and added Jest tests.",
              ]}
            />
            <ProjectCard
              category="Frontend internship · December 2024–May 2026"
              title="Jayu merchant tools"
              description="I developed features for customer management, loyalty rewards, email campaigns, and marketing automation in Angular and TypeScript."
              contributions={[
                "Built customer segmentation, dynamic form validation, and workflows for rewarding multiple customers.",
                "Managed configuration and feature flags with NgRx, refactored shared components, and updated unit tests.",
              ]}
            />
            <ProjectCard
              category="Android app · Java"
              title="MerchantTablet"
              description="I led development of a published Android tablet app that lets merchants award loyalty points at checkout."
              contributions={[
                "Integrated Firebase sign-in, employee verification, and REST APIs.",
                "Built loyalty transactions, input validation, and error feedback.",
              ]}
            />
          </div>
        </section>

        <section id="projects" className="section project-band" aria-labelledby="projects-title">
          <div className="wrap">
            <h2 id="projects-title">More projects</h2>
            <div className="project-grid">
              <ProjectCard
                title="WebTV"
                description="A team-built site for tracking, rating, and reviewing TV shows."
                stack="Python · Flask · SQLAlchemy"
                illustration="tv"
              />
              <ProjectCard
                title="Space Shooter"
                description="A space shooter game built in Python with Pygame."
                illustration="space"
              />
              <ProjectCard
                title="Graphing Equations Game"
                description="A web game for practicing how equations translate to graphs."
                stack="JavaScript · Flask"
                illustration="graph"
              />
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
