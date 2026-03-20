import Layout from "../components/Layout";
import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/siteContent";

function ProjectsPage() {
  return (
    <Layout theme="shared">
      <section className="hero-section compact-hero">
        <div className="container narrow-content">
          <p className="section-eyebrow">Projects</p>
          <h1>Portfolio highlights</h1>
          <p className="hero-support">
            A shared portfolio view that makes room for both technical work and
            awesome creative practice.
          </p>
        </div>
      </section>

      <section id="developer" className="content-section">
        <div className="container">
          <SectionTitle
            eyebrow="Developer portfolio"
            title="Engineering projects"
            text="Frontend, full-stack, and technically grounded work."
          />

          <div className="card-grid">
            {projects.developer.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section id="storytelling" className="content-section section-alt">
        <div className="container">
          <SectionTitle
            eyebrow="Storytelling portfolio"
            title="Creative work"
            text="Narrative design, live experience facilitation, coaching, and community-facing collaboration."
          />

          <div className="card-grid">
            {projects.creative.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default ProjectsPage;
