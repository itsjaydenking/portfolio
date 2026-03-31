import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";
import TestimonialCard from "../components/TestimonialCard";
import IdentityBridge from "../components/IdentityBridge";
import {
  sharedContent,
  jaydenContent,
  projects,
  testimonials,
  profileLinks,
  sharedContact,
} from "../data/siteContent";
import SocialLinks from "../components/SocialLinks";

function JaydenPage() {
  return (
    <Layout theme="jayden">
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="section-eyebrow serif">Jayden King</p>
            <h1>{jaydenContent.title}</h1>
            <p className="hero-lead">{sharedContent.intro}</p>
            <p className="hero-support">{jaydenContent.summary}</p>

            <div className="hero-actions">
              <a
                className="button"
                href={profileLinks.startPlaying}
                target="_blank"
                rel="noreferrer"
              >
                Book on StartPlaying
              </a>
              <a
                className="button button-secondary"
                href={`mailto:${sharedContact.jaydenEmail}`}
              >
                Email Jayden
              </a>
            </div>

            <div className="hero-inline-links" aria-label="Creative links">
              <a
                href={profileLinks.dndInACastle}
                target="_blank"
                rel="noreferrer"
              >
                D&amp;D in a Castle
              </a>
              <a
                href={profileLinks.startPlaying}
                target="_blank"
                rel="noreferrer"
              >
                StartPlaying Profile
              </a>
              <a href={`mailto:${sharedContact.adminEmail}`}>
                Team Collaborations
              </a>
            </div>
            <SocialLinks variant="hero" />
          </div>

          <aside className="card hero-side-card">
            <h2>Creative pillars</h2>
            <ul className="feature-list">
              {jaydenContent.pillars.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <SectionTitle
            eyebrow="Book Jayden"
            title="Choose the best way to work together"
            text="Whether you are looking for a professional GM, a featured storyteller, or a collaborator for a larger creative experience, here are the best places to start."
          />

          <div className="card-grid">
            <article className="card contact-card">
              <h2>Book through StartPlaying</h2>
              <p>
                Best for players, tables, and groups looking to book sessions
                directly.
              </p>
              <a
                className="button"
                href={profileLinks.startPlaying}
                target="_blank"
                rel="noreferrer"
              >
                Book on StartPlaying
              </a>
            </article>

            <article className="card contact-card">
              <h2>View D&amp;D in a Castle profile</h2>
              <p>
                Ideal for visitors who want to view my featured profile with D&D
                in a Castle.
              </p>
              <a
                className="button"
                href={profileLinks.dndInACastle}
                target="_blank"
                rel="noreferrer"
              >
                Visit profile
              </a>
            </article>

            <article className="card contact-card">
              <h2>For larger team collaborations</h2>
              <p>
                Reach out for productions, events, partnerships, and
                multi-person creative projects through Ebonmane.
              </p>
              <a className="button" href={`mailto:${sharedContact.adminEmail}`}>
                Email Ebonmane
              </a>
            </article>
          </div>
        </div>
      </section>

      <section className="content-section section-alt">
        <div className="container">
          <SectionTitle
            eyebrow="Creative positioning"
            title="Narrative experiences shaped by collaboration"
            text="This side of the portfolio highlights narrative design, performance, safety-forward facilitation, and memorable player-centered storytelling."
          />

          <div
            className="tag-list large-gap"
            aria-label="Creative collaborators"
          >
            {jaydenContent.collaborators.map((item) => (
              <span className="tag" key={item}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <SectionTitle
            eyebrow="Creative portfolio"
            title="Selected work and collaboration modes"
            text="A curated overview of the experiences, services, and public-facing creative work I bring to the table."
          />

          <div className="card-grid">
            {projects.creative.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="content-section section-alt">
        <div className="container">
          <SectionTitle
            eyebrow="Reviews"
            title="What people remember most"
            text="Shortened and curated themes from player and collaborator reviews."
          />

          <div className="card-grid testimonials-grid">
            {testimonials.map((item) => (
              <TestimonialCard key={item.quote} item={item} />
            ))}
          </div>
        </div>
      </section>

      <IdentityBridge
        theme="jayden"
        title="See the systems behind the worlds"
        text="My creative work is strengthened by technical thinking. Structure, pacing, UX, and adaptability all come from the same builder mindset."
        linkTo="/jordan"
        linkLabel="Enter the Jordan path"
      />
    </Layout>
  );
}

export default JaydenPage;
