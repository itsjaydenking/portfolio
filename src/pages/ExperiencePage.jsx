import Layout from "../components/Layout";
import SectionTitle from "../components/SectionTitle";
import { experience, jordanContent } from "../data/siteContent";

function ExperiencePage() {
  return (
    <Layout theme="shared">
      <section className="hero-section compact-hero">
        <div className="container narrow-content">
          <p className="section-eyebrow">Experience</p>
          <h1>Work that bridges technology, design, and leadership</h1>
          <p className="hero-support">
            A professional timeline that reflects both engineering growth and
            creative leadership.
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <SectionTitle
            eyebrow="Career path"
            title="Selected roles"
            text="A concise overview of professional experience relevant to both technical and creative opportunities."
          />

          <div className="stacked-cards">
            {experience.map((item) => (
              <article className="card compact-card" key={item.role}>
                <p className="section-eyebrow">{item.category}</p>
                <h2>
                  {item.role} <span>@ {item.company}</span>
                </h2>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section section-alt">
        <div className="container narrow-content">
          <SectionTitle
            eyebrow="Current learning"
            title="What I am sharpening right now"
            text="Ongoing areas of growth that support stronger software systems and more mature product thinking."
          />

          <ul className="feature-list card">
            {jordanContent.currentLearning.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </Layout>
  );
}

export default ExperiencePage;
