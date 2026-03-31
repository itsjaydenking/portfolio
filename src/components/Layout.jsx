import { Link, NavLink } from "react-router-dom";
import { sharedContent, profileLinks } from "../data/siteContent";
import SocialLinks from "../components/SocialLinks";

function Layout({ theme = "shared", children }) {
  return (
    <div className={`site-shell theme-${theme}`}>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <Link className="brand-mark" to="/">
            <span className="brand-title">{sharedContent.siteTitle}</span>
            <span className="brand-subtitle">Software + Storytelling</span>
          </Link>

          <nav className="site-nav" aria-label="Primary">
            <NavLink to="/about">About</NavLink>
            <NavLink to="/projects">Projects</NavLink>
            <NavLink to="/experience">Experience</NavLink>
            <NavLink to="/testimonials">Testimonials</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>
        </div>
      </header>

      <main id="main-content">{children}</main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <p className="footer-title">{sharedContent.siteTitle}</p>
            <p className="footer-copy">{sharedContent.intro}</p>

            <div className="footer-social">
              <SocialLinks />
            </div>
          </div>

          <div className="footer-links">
            <Link to="/jordan">Jordan</Link>
            <Link to="/jayden">Jayden</Link>
            <Link to="/contact">Contact</Link>
            <a href={profileLinks.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={profileLinks.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={profileLinks.resume} target="_blank" rel="noreferrer">
              Resume
            </a>
            <a
              href={profileLinks.startPlaying}
              target="_blank"
              rel="noreferrer"
            >
              Book Jayden
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
