import Layout from "../components/Layout";
import SectionTitle from "../components/SectionTitle";
import {
  sharedContent,
  jordanContent,
  jaydenContent,
} from "../data/siteContent";

function AboutPage() {
  return (
    <Layout theme="shared">
      <section className="hero-section compact-hero">
        <div className="container narrow-content">
          <p className="section-eyebrow">About</p>
          <h1>One creator, two lenses</h1>
          <p className="hero-lead">{sharedContent.intro}</p>
          <p className="hero-support">
            This portfolio is designed to help visitors quickly understand how I
            work, whether they know me through engineering, storytelling, or
            both. Jordan Campbell and Jayden King are not separate brands. They
            are two intentional expressions of the same creative and technical
            practice.
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="container split-section">
          <article className="card">
            <SectionTitle
              eyebrow="Jordan Campbell"
              title="The systems builder"
              text={jordanContent.summary}
            />
          </article>

          <article className="card">
            <SectionTitle
              eyebrow="Jayden King"
              title="The experience designer"
              text={jaydenContent.summary}
            />
          </article>
        </div>
      </section>

      <section className="content-section section-alt">
        <div className="container narrow-content">
          <SectionTitle
            eyebrow="How they connect"
            title="Technical clarity meets narrative depth"
            text="The same instincts drive both sides of my work: thoughtful structure, audience awareness, emotional intelligence, collaboration, and a strong sense of how people move through experiences."
          />

          <div className="stacked-cards">
            <article className="card compact-card">
              <h3>Engineering informs storytelling</h3>
              <p>
                Building software sharpens my thinking around structure,
                usability, pacing, and how people navigate complex systems.
              </p>
            </article>

            <article className="card compact-card">
              <h3>Storytelling informs engineering</h3>
              <p>
                Designing narrative experiences strengthens empathy, clarity,
                user perspective, and the ability to build for real people.
              </p>
            </article>

            <article className="card compact-card">
              <h3>One hub, many opportunities</h3>
              <p>
                Whether the opportunity is technical, creative, or somewhere in
                between, this site gives people a clear way to understand the
                full picture without confusion.
              </p>
            </article>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default AboutPage;
