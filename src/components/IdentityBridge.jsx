import { Link } from "react-router-dom";

function IdentityBridge({ theme = "shared", title, text, linkTo, linkLabel }) {
  return (
    <section className={`identity-bridge bridge-${theme}`}>
      <div className="container">
        <div className="bridge-card">
          <p className="section-eyebrow">Connected identity</p>
          <h2>{title}</h2>
          <p>{text}</p>
          <Link className="button button-secondary" to={linkTo}>
            {linkLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}

export default IdentityBridge;
