import { PROFILE } from "../data/portfolio";

export default function About() {
  const hasVolunteering =
    Boolean(PROFILE.volunteeringIn) && PROFILE.volunteeringIn !== "----";

  return (
    <section
      id="about"
      className="page-section"
      aria-labelledby="about-heading"
    >
      <div className="shell">
        <div className="section-header" data-reveal="">
          <h2 id="about-heading">About</h2>
          <p className="section-caption meta">Perspective &amp; background</p>
        </div>

        <div className="about-grid">
          <div className="about-copy" data-reveal="">
            <h3>Curious about problems, practical about building.</h3>
            <p>
              I’m Aindra Moh, a product builder based in Myanmar. My interest in
              digital products starts with everyday observation—noticing where a
              process feels confusing or unnecessarily slow, asking why it works
              that way, and exploring how a well-shaped tool could make it
              clearer.
            </p>
            <p>
              I enjoy working across the full loop of framing an idea, designing
              a calm user interface, and writing the frontend code to put a
              working version into people’s hands.
            </p>
            <p>
              I’m still actively growing my craft. Right now, I’m building{" "}
              <strong>MOSS MENU</strong>
              {hasVolunteering ? (
                <>
                  , volunteering in <strong>{PROFILE.volunteeringIn}</strong>,
                  and deepening
                </>
              ) : (
                " and deepening"
              )}{" "}
              my foundation in full-stack engineering, product systems, and
              real-world customer discovery by shipping practical work.
            </p>
          </div>

          <aside
            className="about-aside"
            data-reveal=""
            style={{ "--delay": "0.08s" }}
          >
            {PROFILE.photoUrl && (
              <figure className="about-portrait">
                <img
                  src={PROFILE.photoUrl}
                  alt={PROFILE.name}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="meta">
                  {PROFILE.name} · {PROFILE.location}
                </figcaption>
              </figure>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
