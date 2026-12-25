import { FEATURED_PROJECTS, PROFILE } from "../data/portfolio";

export default function SelectedWork() {
  const hasVolunteering =
    Boolean(PROFILE.volunteeringIn) && PROFILE.volunteeringIn !== "----";

  return (
    <section id="work" className="page-section" aria-labelledby="work-heading">
      <div className="shell">
        <div className="section-header" data-reveal="">
          <h2 id="work-heading">Selected Work</h2>
          <p className="section-caption meta">Real projects &amp; ongoing work</p>
        </div>

        <div className="work-list">
          {FEATURED_PROJECTS.map((project) => (
            <article
              className="project-case"
              key={project.title}
              data-reveal=""
            >
              <aside className="project-sidebar">
                <div className="project-index meta">{project.index}</div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-category">{project.category}</p>

                <dl className="project-facts meta">
                  <div>
                    <dt>Role</dt>
                    <dd>{project.role}</dd>
                  </div>
                  <div>
                    <dt>Stack</dt>
                    <dd>{project.stack}</dd>
                  </div>
                  <div>
                    <dt>Status</dt>
                    <dd>{project.statusLabel}</dd>
                  </div>
                </dl>

                {project.liveUrl && (
                  <a
                    className="project-link meta"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Visit {project.liveLabel} <span aria-hidden="true">↗</span>
                  </a>
                )}
              </aside>

              <div className="project-narrative">
                <div className="narrative-block">
                  <h4 className="meta">What it is</h4>
                  <p className="narrative-lead">{project.overview}</p>
                </div>

                <div className="narrative-block">
                  <h4 className="meta">Problem &amp; Opportunity</h4>
                  <p>{project.problem}</p>
                </div>

                {project.flow && project.flow.length > 0 && (
                  <div className="project-flow" aria-label="Customer menu flow">
                    <span className="flow-caption meta">Core customer flow</span>
                    <ol className="flow-steps meta">
                      {project.flow.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </div>
                )}

                <div
                  className="project-preview"
                  aria-label="MOSS MENU layout modes preview"
                >
                  <div className="preview-header meta">
                    <span>Interface Modes</span>
                    <span>EN / MY Bilingual · Mobile-first</span>
                  </div>
                  <div className="preview-grid">
                    <div className="preview-frame">
                      <div className="preview-bar meta">
                        <span>01 / Classic</span>
                        <span>Photo-led</span>
                      </div>
                      <div className="preview-card-mock">
                        <div className="preview-thumb" aria-hidden="true">
                          <span>Dish Photo</span>
                        </div>
                        <div className="preview-dish">
                          <strong>Tea Leaf Salad</strong>
                          <span className="preview-my">လက်ဖက်သုပ်</span>
                          <span className="preview-price meta">6,500 MMK</span>
                        </div>
                      </div>
                    </div>

                    <div className="preview-frame">
                      <div className="preview-bar meta">
                        <span>02 / Editorial</span>
                        <span>Type-led</span>
                      </div>
                      <ul className="preview-menu-list">
                        <li>
                          <div>
                            <strong>Shan Noodles</strong>
                            <span className="preview-my">ရှမ်းခေါက်ဆွဲ</span>
                          </div>
                          <span className="preview-price meta">5,000 MMK</span>
                        </li>
                        <li>
                          <div>
                            <strong>Coconut Chicken</strong>
                            <span className="preview-my">အုန်းနို့ခေါက်ဆွဲ</span>
                          </div>
                          <span className="preview-price meta">5,500 MMK</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="narrative-block">
                  <h4 className="meta">Key Product &amp; Design Decisions</h4>
                  <ul className="decision-list">
                    {project.decisions.map((decision) => (
                      <li key={decision}>{decision}</li>
                    ))}
                  </ul>
                </div>

                <div className="narrative-block narrative-status">
                  <h4 className="meta">Current Status</h4>
                  <p>{project.outcome}</p>
                </div>
              </div>
            </article>
          ))}

          {hasVolunteering && (
            <article className="volunteering-row" data-reveal="">
              <div className="volunteering-label meta">
                <span className="project-index">02</span>
                <span>Ongoing Commitment</span>
              </div>
              <div className="volunteering-body">
                <h3>Currently volunteering in {PROFILE.volunteeringIn}</h3>
                <p>
                  Contributing time and practical support alongside my
                  independent product work.
                </p>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
