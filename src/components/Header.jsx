import { NAV_ITEMS, PROFILE } from "../data/portfolio";

export default function Header({ activeSection }) {
  return (
    <>
      <a className="skip-link meta" href="#main-content">
        Skip to main content
      </a>
      <header className="site-header">
        <div className="shell header-inner">
          <div className="brand">
            <a
              className="site-name"
              href="#top"
              aria-label={`${PROFILE.name} — back to top`}
            >
              {PROFILE.name}
            </a>
            <span className="brand-divider" aria-hidden="true">
              /
            </span>
            <span className="site-role meta">{PROFILE.title}</span>
          </div>

          <nav className="site-nav meta" aria-label="Primary sections">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={isActive ? "is-active" : undefined}
                  aria-current={isActive ? "true" : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      </header>
    </>
  );
}
