import Layout from "../components/Layout";
import SectionTitle from "../components/SectionTitle";
import SocialLinks from "../components/SocialLinks";
import {
  contactOptions,
  profileLinks,
  sharedContact,
} from "../data/siteContent";

function ContactPage() {
  return (
    <Layout theme="shared">
      <section className="hero-section compact-hero">
        <div className="container narrow-content">
          <p className="section-eyebrow">Contact</p>
          <h1>Choose the best way to reach out</h1>
          <p className="hero-support">
            Whether you are hiring for engineering, exploring a creative
            collaboration, or reaching out for networking, this site is built to
            keep that next step simple.
          </p>
          <p className="small-note">
            Use the path that best matches the opportunity so your message gets
            to the right place faster.
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <SectionTitle
            eyebrow="Opportunities"
            title="How people can work with you"
            text="Clear paths reduce friction and help visitors self-select quickly."
          />

          <div className="card-grid">
            {contactOptions.map((item) => (
              <article className="card contact-card" key={item.title}>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
                <a className="button" href={item.href}>
                  {item.ctaLabel}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section section-alt">
        <div className="container">
          <SectionTitle
            eyebrow="Profiles"
            title="External links"
            text="Useful destination links for hiring, booking, and learning more."
          />

          <div className="tag-list large-gap">
            <a
              className="tag tag-link"
              href={profileLinks.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a
              className="tag tag-link"
              href={profileLinks.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              className="tag tag-link"
              href={profileLinks.resume}
              target="_blank"
              rel="noreferrer"
            >
              Resume PDF
            </a>
            <a
              className="tag tag-link"
              href={profileLinks.startPlaying}
              target="_blank"
              rel="noreferrer"
            >
              StartPlaying
            </a>
            <a
              className="tag tag-link"
              href={profileLinks.dndInACastle}
              target="_blank"
              rel="noreferrer"
            >
              D&amp;D in a Castle
            </a>
          </div>

          {/* 👇 ADD THIS RIGHT HERE */}
          <div className="contact-social">
            <SocialLinks />
          </div>

          <div className="stacked-cards contact-notes">
            <article className="card compact-card">
              <h2>Email guide</h2>
              <ul className="feature-list">
                <li>
                  <strong>Jordan:</strong> {sharedContact.jordanEmail}
                </li>
                <li>
                  <strong>Jayden:</strong> {sharedContact.jaydenEmail}
                </li>
                <li>
                  <strong>Ebonmane:</strong> {sharedContact.adminEmail}
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default ContactPage;
