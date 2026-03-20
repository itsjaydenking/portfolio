import Layout from "../components/Layout";
import SectionTitle from "../components/SectionTitle";
import TestimonialCard from "../components/TestimonialCard";
import { testimonials } from "../data/siteContent";

function TestimonialsPage() {
  const featuredTestimonials = testimonials.filter((item) => item.featured);
  const standardTestimonials = testimonials.filter((item) => !item.featured);

  return (
    <Layout theme="shared">
      <section className="hero-section compact-hero">
        <div className="container narrow-content">
          <p className="section-eyebrow">Testimonials</p>
          <h1>What players and collaborators remember</h1>
          <p className="hero-support">
            A curated collection of real feedback from players, collaborators,
            and public-facing events. Quotes are shortened for readability where
            needed, while preserving the original meaning.
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <SectionTitle
            eyebrow="Featured praise"
            title="The strongest recurring themes"
            text="Storytelling, world-building, safety, adaptability, emotional impact, and unforgettable player experiences."
          />

          <div className="card-grid testimonials-grid featured-testimonials-grid">
            {featuredTestimonials.map((item) => (
              <TestimonialCard
                key={`${item.source}-${item.quote}`}
                item={item}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="content-section section-alt">
        <div className="container">
          <SectionTitle
            eyebrow="More player praise"
            title="Additional feedback"
            text="A wider selection of reviews from one-shots, campaigns, returning players, and community collaborators."
          />

          <div className="card-grid testimonials-grid">
            {standardTestimonials.map((item) => (
              <TestimonialCard
                key={`${item.source}-${item.quote}`}
                item={item}
              />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default TestimonialsPage;
