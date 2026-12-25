import { useState } from "react";
import { CONTACT_LINKS, PROFILE } from "../data/portfolio";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [formStatus, setFormStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const hasEndpoint = Boolean(PROFILE.formspreeEndpoint);

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (formStatus.type) setFormStatus({ type: "", message: "" });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_LINKS.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    const errors = {};
    if (!name) errors.name = "Please enter your name.";
    if (!email) {
      errors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (!message) errors.message = "Please enter a short message.";

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFormStatus({
        type: "error",
        message: "Please check the highlighted fields above.",
      });
      return;
    }

    if (!hasEndpoint) {
      const subject = encodeURIComponent(`Conversation with ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\n${message}`
      );
      window.location.href = `mailto:${CONTACT_LINKS.email}?subject=${subject}&body=${body}`;
      setFormStatus({
        type: "success",
        message:
          "Opening your email app with your draft. Your text is kept here in case you prefer to copy or email directly.",
      });
      return;
    }

    setSubmitting(true);
    setFormStatus({ type: "", message: "" });
    try {
      const res = await fetch(PROFILE.formspreeEndpoint, {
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
      setFieldErrors({});
      setFormStatus({
        type: "success",
        message: "Message sent. Thank you—I will get back to you soon.",
      });
    } catch {
      setFormStatus({
        type: "error",
        message: `Could not send right now. Please email ${CONTACT_LINKS.email} directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="page-section"
      aria-labelledby="contact-heading"
    >
      <div className="shell">
        <div className="section-header" data-reveal="">
          <h2 id="contact-heading">Contact</h2>
          <p className="section-caption meta">Collaborations &amp; conversations</p>
        </div>

        <div className="contact-grid">
          <div className="contact-intro" data-reveal="">
            <h3>Open to thoughtful collaborations and conversations.</h3>
            <p>
              Whether you’re exploring an early product idea, looking for a
              collaborator across UX/UI and frontend build, or simply want to
              exchange notes on building products, feel free to reach out.
            </p>

            <dl className="contact-channels meta">
              <div className="channel-primary">
                <dt>Email (Primary)</dt>
                <dd className="channel-email-actions">
                  <a href={`mailto:${CONTACT_LINKS.email}`}>
                    {CONTACT_LINKS.email}
                  </a>
                  <button
                    type="button"
                    className="copy-email-btn meta"
                    onClick={handleCopyEmail}
                  >
                    {copiedEmail ? "Copied" : "Copy"}
                  </button>
                </dd>
              </div>
              <div>
                <dt>WhatsApp</dt>
                <dd>
                  <a
                    href={CONTACT_LINKS.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {CONTACT_LINKS.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Telegram</dt>
                <dd>
                  <a
                    href={CONTACT_LINKS.telegramUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {CONTACT_LINKS.telegramHandle}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="contact-socials meta">
              {CONTACT_LINKS.social.map((item) => (
                <a
                  key={item.label}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {item.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
            noValidate
            data-reveal=""
            style={{ "--delay": "0.06s" }}
          >
            <label className="form-field">
              <span className="meta">Name</span>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleFieldChange}
                placeholder="Your name"
                autoComplete="name"
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={fieldErrors.name ? "err-name" : undefined}
                required
              />
              {fieldErrors.name && (
                <span id="err-name" className="field-error">
                  {fieldErrors.name}
                </span>
              )}
            </label>

            <label className="form-field">
              <span className="meta">Email</span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleFieldChange}
                placeholder="you@example.com"
                autoComplete="email"
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? "err-email" : undefined}
                required
              />
              {fieldErrors.email && (
                <span id="err-email" className="field-error">
                  {fieldErrors.email}
                </span>
              )}
            </label>

            <label className="form-field">
              <span className="meta">Message</span>
              <textarea
                name="message"
                rows={4}
                value={form.message}
                onChange={handleFieldChange}
                placeholder="Tell me a little about your project or idea..."
                aria-invalid={Boolean(fieldErrors.message)}
                aria-describedby={
                  fieldErrors.message ? "err-message" : undefined
                }
                required
              />
              {fieldErrors.message && (
                <span id="err-message" className="field-error">
                  {fieldErrors.message}
                </span>
              )}
            </label>

            <div className="form-actions">
              <button
                type="submit"
                className="btn btn-primary btn-submit"
                disabled={submitting}
              >
                {submitting
                  ? "Sending..."
                  : hasEndpoint
                    ? "Send message"
                    : "Draft in email app"}
              </button>
              {!hasEndpoint && (
                <span className="form-hint">
                  Opens your default mail app with your message pre-filled.
                </span>
              )}
            </div>

            {formStatus.message && (
              <p
                className={`form-status meta ${
                  formStatus.type === "error" ? "is-error" : "is-success"
                }`}
                role={formStatus.type === "error" ? "alert" : "status"}
              >
                {formStatus.message}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
