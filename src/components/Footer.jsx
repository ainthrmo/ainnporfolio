import { CONTACT_LINKS, PROFILE } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid meta">
        <div>
          <b>{PROFILE.name}</b>
          <span>
            {PROFILE.title} · {new Date().getFullYear()}
          </span>
        </div>

        <div>
          <b>Email</b>
          <a href={`mailto:${CONTACT_LINKS.email}`}>{CONTACT_LINKS.email}</a>
        </div>

        <div>
          <b>Messaging</b>
          <span>
            <a
              href={CONTACT_LINKS.whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>{" "}
            ·{" "}
            <a href={CONTACT_LINKS.telegramUrl} target="_blank" rel="noreferrer">
              Telegram
            </a>{" "}
            · <a href={`tel:${CONTACT_LINKS.phoneRaw}`}>Phone</a>
          </span>
        </div>

        <div>
          <b>Elsewhere</b>
          <span>
            {CONTACT_LINKS.social.map((item, idx) => (
              <span key={item.label}>
                {idx > 0 && " · "}
                <a href={item.url} target="_blank" rel="noreferrer">
                  {item.label}
                </a>
              </span>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
