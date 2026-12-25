import { PROFILE } from "../data/portfolio";

export default function Hero() {
  return (
    <section className="hero-section" id="top" aria-labelledby="hero-heading">
      <div className="shell hero-shell">
        <h1 id="hero-heading" className="hero-name-heading">
          {PROFILE.name}
        </h1>

        <p className="hero-role-line meta">
          <span>{PROFILE.title}</span>
          <span className="hero-meta-sep" aria-hidden="true">
            ·
          </span>
          <span>{PROFILE.location}</span>
        </p>

        <p className="hero-statement-lead">{PROFILE.statement}</p>

        <div className="hero-actions">
          <a className="btn btn-primary" href="#work">
            Selected work <span aria-hidden="true">↓</span>
          </a>
          <a className="btn btn-secondary" href="#contact">
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
