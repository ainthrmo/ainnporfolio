import { FOCUS_AREAS } from "../data/portfolio";

export default function WhatIDo() {
  return (
    <section
      id="what-i-do"
      className="page-section"
      aria-labelledby="what-i-do-heading"
    >
      <div className="shell">
        <div className="section-header" data-reveal="">
          <h2 id="what-i-do-heading">What I Do</h2>
          <p className="section-caption meta">Practical focus areas</p>
        </div>

        <div className="focus-rows">
          {FOCUS_AREAS.map((item, idx) => (
            <div
              className="focus-row"
              key={item.title}
              data-reveal=""
              style={{ "--delay": `${idx * 0.05}s` }}
            >
              <div className="focus-heading">
                <span className="focus-index meta">{item.index}</span>
                <h3>{item.title}</h3>
              </div>
              <div className="focus-content">
                <p>{item.description}</p>
                <span className="focus-deliverables meta">
                  {item.deliverables}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
