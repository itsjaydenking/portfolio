import { profileLinks } from "../data/siteContent";

function SocialLinks({ variant = "default" }) {
  return (
    <div
      className={`social-links social-${variant}`}
      aria-label="Social media links"
    >
      <a
        href={profileLinks.instagram}
        target="_blank"
        rel="noreferrer"
        aria-label="Instagram"
      >
        <span>📸</span>
      </a>

      <a
        href={profileLinks.threads}
        target="_blank"
        rel="noreferrer"
        aria-label="Threads"
      >
        <span>🧵</span>
      </a>

      <a
        href={profileLinks.twitch}
        target="_blank"
        rel="noreferrer"
        aria-label="Twitch"
      >
        <span>🎮</span>
      </a>
    </div>
  );
}

export default SocialLinks;
