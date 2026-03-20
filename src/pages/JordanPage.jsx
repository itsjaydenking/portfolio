import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";
import IdentityBridge from "../components/IdentityBridge";
import {
  sharedContent,
  jordanContent,
  projects,
  experience,
  profileLinks,
  sharedContact,
} from "../data/siteContent";

function JordanPage() {
  return (
    <Layout theme="jordan">
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="section-eyebrow">Jordan Campbell</p>
            <h1>{jordanContent.title}</h1>
            <p className="hero-lead">{sharedContent.intro}</p>
            <p className="hero-support">{jordanContent.summary}</p>

            <div className="hero-actions">
              <Link className="button" to="/projects#developer">
                View projects
              </Link>
              <a
                className="button button-secondary"
                href={`mailto:${sharedContact.jordanEmail}`}
              >
                Email Jordan
              </a>
            </div>

            <div className="hero-inline-links" aria-label="Professional links">
              <a href={profileLinks.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href={profileLinks.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={profileLinks.resume} target="_blank" rel="noreferrer">
                Resume PDF
              </a>
            </div>
          </div>

          <aside className="card hero-side-card">
            <h2>Focus</h2>
            <ul className="feature-list">
              {jordanContent.focusAreas.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <SectionTitle
            eyebrow="Technical strengths"
            title="Built for production, clarity, and maintainability"
            text="The engineering side of the portfolio is designed for recruiters and collaborators who want a fast, credible read on how I build."
          />

          <div className="tag-list large-gap" aria-label="Tech stack">
            {jordanContent.techStack.map((item) => (
              <span className="tag" key={item}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section section-alt">
        <div className="container">
          <SectionTitle
            eyebrow="Featured developer work"
            title="Selected projects"
            text="A mix of frontend, full-stack, and hybrid technical work."
          />

          <div className="card-grid">
            {projects.developer.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="container split-section">
          <div>
            <SectionTitle
              eyebrow="Experience"
              title="Professional foundation"
              text="Roles that connect technical execution, creative thinking, and leadership."
            />

            <div className="stacked-cards">
              {experience.map((item) => (
                <article className="card compact-card" key={item.role}>
                  <p className="section-eyebrow">{item.category}</p>
                  <h3>
                    {item.role} <span>@ {item.company}</span>
                  </h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>

          <aside className="card sidebar-card">
            <h2>Currently learning</h2>
            <ul className="feature-list">
              {jordanContent.currentLearning.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <IdentityBridge
        theme="jordan"
        title="Explore my storytelling work"
        text="The same person who builds systems also designs worlds. My creative practice sharpens empathy, pacing, audience awareness, and experience design."
        linkTo="/jayden"
        linkLabel="Enter the Jayden path"
      />
    </Layout>
  );
}

export default JordanPage;
