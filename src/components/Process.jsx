import { PROCESS_STEPS } from "../data/portfolio";

export default function Process() {
  return (
    <section
      id="process"
      className="page-section"
      aria-labelledby="process-heading"
    >
      <div className="shell">
        <div className="section-header" data-reveal="">
          <h2 id="process-heading">Process</h2>
          <p className="section-caption meta">
            Understand → Define → Design → Build
          </p>
        </div>

        <ol className="process-grid">
          {PROCESS_STEPS.map((item, idx) => (
            <li
              className="process-card"
              key={item.step}
              data-reveal=""
              style={{ "--delay": `${idx * 0.05}s`, "--step": idx + 1 }}
            >
              <div className="process-top">
                <span className="process-num">{item.step}</span>
                {idx < PROCESS_STEPS.length - 1 ? (
                  <span className="process-arrow" aria-hidden="true">
                    →
                  </span>
                ) : (
                  <span className="process-arrow process-done" aria-hidden="true">
                    ↗
                  </span>
                )}
              </div>

              <div className="process-body">
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </div>

              <div className="process-meter" aria-hidden="true">
                <span className="process-meter-fill" />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
