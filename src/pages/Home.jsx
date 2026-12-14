import { useEffect, useState } from "react";
import SEO from "../components/SEO";

const PROFILE_PHOTO_URL = "/images/profile.jpg"; // 4:5 hero portrait
const FORMSPREE_ENDPOINT = ""; // Set to your https://formspree.io/f/xxxxxx endpoint for direct form submissions

const SERVICES = [
  {
    label: "Websites",
    description:
      "Fast, readable marketing sites and landing pages designed on a clear grid and coded from scratch.",
  },
  {
    label: "Web products",
    description:
      "Focused React interfaces and small SaaS tools built end-to-end from idea to launch.",
  },
  {
    label: "Product design",
    description:
      "Layout systems, typography, and stripped-back visual direction for founders and small businesses.",
  },
];

const PROJECTS = [
  {
    title: "MOSSQR",
    description:
      "A visual QR menu and ordering experience that helps restaurants make every dish easier to discover.",
    tools: "React · Product Design",
    liveUrl: "https://getmossqr.com",
  },
];

// Add published episodes ({ title, link, length }) to display the Vlogs section
const VLOGS = [];

// Add a real quote ({ quote, name, business }) to display the Kind words section
const TESTIMONIAL = null;

export default function Home() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [formStatus, setFormStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const targets = document.querySelectorAll("[data-reveal]");
    if (!targets.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );

    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (formStatus.type) setFormStatus({ type: "", message: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      setFormStatus({
        type: "error",
        message: "Please fill in your name, email, and message.",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormStatus({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    if (!FORMSPREE_ENDPOINT) {
      const subject = encodeURIComponent(`Project inquiry from ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\n${message}`
      );
      window.location.href = `mailto:ainthrmo@gmail.com?subject=${subject}&body=${body}`;
      setFormStatus({
        type: "success",
        message:
          "Opening your email client. You can also reach me on WhatsApp or Telegram.",
      });
      setForm({ name: "", email: "", message: "" });
      return;
    }

    setSubmitting(true);
    setFormStatus({ type: "", message: "" });
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });

      if (!res.ok) {
        throw new Error("Request failed");
      }

      setForm({ name: "", email: "", message: "" });
      setFormStatus({
        type: "success",
        message: "Message sent. I reply within two days.",
      });
    } catch {
      setFormStatus({
        type: "error",
        message:
          "Could not send right now. Please email ainthrmo@gmail.com directly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SEO
        title="Aindra Moh | Product Builder"
        description="Aindra Moh is a product builder creating digital products and web experiences through product thinking, UX/UI design, and frontend development."
        path="/"
      />
      <div className="grid" aria-hidden="true">
        <i></i>
        <i></i>
        <i></i>
        <i></i>
        <i></i>
        <i></i>
      </div>

      <header className="meta site-header">
        <div>
          <a className="site-name" href="#top" aria-label="Aindra Moh — back to top">
            Aindra Moh
          </a>
          <span className="site-role">Designer &amp; developer</span>
        </div>
        <nav aria-label="Sections">
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <div className={`hero${PROFILE_PHOTO_URL ? " has-photo" : ""}`} id="top">
          <div className="hero-kicker meta">
            Independent designer &amp; developer · Myanmar
          </div>
          <h1>
            <span className="line">
              <span className="l1">Digital products</span>
            </span>
            <span className="line">
              <span className="l2">built to move.</span>
            </span>
            <span className="bar" aria-hidden="true"></span>
          </h1>

          <div className="hero-intro">
            <p className="hero-sub">
              I design and build focused websites and web products that help
              small businesses explain their value, earn trust, and grow.
            </p>
            <div className="hero-details">
              <div className="meta hero-meta">
                <b>Currently</b>Building MOSSQR, a digital QR menu for
                restaurants.
                <br />
                Available for selected projects.
              </div>
              <div className="hero-actions">
                <a className="hero-cta hero-cta-primary" href="#contact">
                  Start a project <span aria-hidden="true">↗</span>
                </a>
                <a className="hero-cta hero-cta-secondary" href="#work">
                  View selected work <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>

          {PROFILE_PHOTO_URL && (
            <figure className="hero-photo">
              <img
                src={PROFILE_PHOTO_URL}
                alt="Aindra Moh"
                loading="eager"
                decoding="async"
              />
            </figure>
          )}
        </div>
      </main>

      <section id="services">
        <main className="section-shell">
          <h2>Services</h2>
          <div className="rows" data-reveal="">
            {SERVICES.map((service) => (
              <div className="row-item" key={service.label}>
                <div className="row-label meta">{service.label}</div>
                <div className="row-body">
                  <p>{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </main>
      </section>

      <section id="work">
        <main className="section-shell">
          <h2>Work</h2>
          <div className="work-list">
            {PROJECTS.map((project) => (
              <article
                className="work-item"
                key={project.title}
                data-reveal=""
              >
                <a
                  className="work-thumb"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Visit ${project.title}`}
                >
                  <span className="meta">MOSSQR · LIVE PRODUCT</span>
                </a>
                <div className="work-info">
                  <h3>{project.title}</h3>
                  <p className="work-desc">{project.description}</p>
                  <div className="work-meta meta">
                    {project.tools && (
                      <div>
                        <b>Role &amp; stack</b>
                        {project.tools}
                      </div>
                    )}
                    {project.liveUrl && (
                      <div>
                        <b>Live site</b>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Visit project ↗
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </main>
      </section>

      {VLOGS.length > 0 && (
        <section id="vlogs">
          <main className="section-shell">
            <h2>Vlogs</h2>
            <div className="stage">
              <div className="vlogs">
                <div className="red" data-reveal="">
                  <h3>Vlogs</h3>
                  <p>
                    Short videos from my desk: how I design, build and run a
                    product on my own.
                  </p>
                </div>
                {VLOGS.map((vlog) => (
                  <a
                    className="v"
                    key={vlog.title}
                    href={vlog.link}
                    target="_blank"
                    rel="noreferrer"
                    data-reveal=""
                  >
                    <div className="vt"></div>
                    <div>
                      <strong>{vlog.title}</strong>
                      <span className="meta">{vlog.length}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </main>
        </section>
      )}

      <section id="about">
        <main className="section-shell">
          <h2>About</h2>
        </main>
        <div className="about">
          <div className="red" data-reveal="">
            <h3>Clear thinking from strategy to launch.</h3>
              <p>
                I design and build digital products from strategy through
                launch, combining product thinking, interface design, and
                front-end development.
              </p>
              <p>
                My work turns complex ideas into clear, useful experiences
                that are easier to understand and act on.
              </p>
            </div>
            <div className="side meta">
              <p>
                <b>Capabilities</b>Product design
                <br />
                UX direction
                <br />
                React development
                <br />
                Launch-ready implementation
            </p>
          </div>
        </div>
      </section>

      {TESTIMONIAL && (
        <section id="kind-words">
          <main className="section-shell">
            <h2>Kind words</h2>
            <blockquote className="testimonial" data-reveal="">
              <p>“{TESTIMONIAL.quote}”</p>
              <footer className="meta">
                <b>{TESTIMONIAL.name}</b>
                {TESTIMONIAL.business}
              </footer>
            </blockquote>
          </main>
        </section>
      )}

      <section id="contact">
        <main className="section-shell">
          <h2>Contact</h2>
          <div className="contact-split" data-reveal="">
            <div className="contact-left">
              <h3>Let’s build something clear.</h3>
              <p>
                Tell me what you sell, who visits, and what you want them to do.
                I reply within two days.
              </p>
              <div className="contact-links meta">
                <a
                  href="https://github.com/ainthrmo"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>
                <a
                  href="https://www.linkedin.com/in/aindra-moh-741851412/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn ↗
                </a>
                <a
                  href="https://www.instagram.com/ainthrmo/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Instagram ↗
                </a>
              </div>
              <div className="contact-direct meta">
                <div>
                  <b>Email</b>
                  <a href="mailto:ainthrmo@gmail.com">ainthrmo@gmail.com</a>
                </div>
                <div>
                  <b>WhatsApp / Viber</b>
                  <a
                    href="https://wa.me/959969069005"
                    target="_blank"
                    rel="noreferrer"
                  >
                    +95 9 969 069 005
                  </a>
                </div>
                <div>
                  <b>Telegram</b>
                  <a
                    href="https://t.me/ainthrmo"
                    target="_blank"
                    rel="noreferrer"
                  >
                    @ainthrmo
                  </a>
                </div>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <label className="meta">
                <span>Name</span>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleFieldChange}
                  placeholder="Your name"
                  required
                />
              </label>
              <label className="meta">
                <span>Email</span>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleFieldChange}
                  placeholder="you@example.com"
                  required
                />
              </label>
              <label className="meta">
                <span>Message</span>
                <textarea
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleFieldChange}
                  placeholder="What are we building?"
                  required
                />
              </label>
              <button type="submit" className="btn-send" disabled={submitting}>
                {submitting ? "Sending..." : "Send message"}
              </button>
              {formStatus.message && (
                <p
                  className={`form-status meta ${
                    formStatus.type === "error" ? "is-error" : "is-success"
                  }`}
                  role="status"
                >
                  {formStatus.message}
                </p>
              )}
            </form>
          </div>
        </main>
      </section>

      <footer className="site-footer meta">
        <div>
          <b>Portfolio</b>Aindra Moh · 2026
        </div>
        <div>
          <b>Email</b>
          <a href="mailto:ainthrmo@gmail.com">ainthrmo@gmail.com</a>
        </div>
        <div>
          <b>Messaging</b>
          <a
            href="https://wa.me/959969069005"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>{" "}
          · <a href="tel:+959969069005">Viber +959969069005</a> ·{" "}
          <a href="https://t.me/ainthrmo" target="_blank" rel="noreferrer">
            Telegram
          </a>
        </div>
        <div>
          <b>Social</b>
          <a
            href="https://www.linkedin.com/in/aindra-moh-741851412/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>{" "}
          ·{" "}
          <a
            href="https://www.instagram.com/ainthrmo/"
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>
        </div>
      </footer>
    </>
  );
}
