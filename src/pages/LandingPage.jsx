import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { sharedContent } from "../data/siteContent";

function LandingPage() {
  return (
    <Layout theme="shared">
      <section className="landing-hero">
        <div className="container">
          <div className="hero-copy hero-copy-centered">
            <p className="section-eyebrow">Choose your path</p>
            <h1>{sharedContent.siteTitle}</h1>
            <p className="hero-lead">{sharedContent.intro}</p>
            <p className="hero-support">{sharedContent.shortBio}</p>
          </div>

          <div className="gateway-grid" aria-label="Choose your path">
            <article className="gateway-card gateway-jordan">
              <p className="gateway-label">Enter as an Engineer</p>
              <h2>Jordan Campbell</h2>
              <p>
                Explore software engineering work, technical skills, projects,
                production systems, and professional experience.
              </p>
              <p className="gateway-supporting-copy">
                For recruiters, technical collaborators, and teams hiring for
                frontend or full-stack work.
              </p>
              <Link className="button" to="/jordan">
                View engineering path
              </Link>
            </article>

            <article className="gateway-card gateway-jayden">
              <p className="gateway-label">Enter as a Storyteller</p>
              <h2>Jayden King</h2>
              <p>
                Explore narrative design, performance, game mastering, creative
                collaborations, and public-facing industry work.
              </p>
              <p className="gateway-supporting-copy">
                For event organizers, players, studios, and collaborators
                seeking deep storytelling and performance.
              </p>
              <Link className="button" to="/jayden">
                View storytelling path
              </Link>
            </article>
          </div>

          <div className="landing-note">
            <p>Not two separate portfolios. One creator, two ways to engage.</p>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default LandingPage;
