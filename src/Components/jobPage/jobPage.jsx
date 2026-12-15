import React from "react";
import { Link } from "react-router-dom";
import "./jobPage.css";

export default function JobPage({ job }) {
  const subject = encodeURIComponent(`Application: ${job.title}`);

  return (
    <>
      <section className="aw-banner aw-banner--compact">
        <div className="aw-container">
          <Link className="aw-job-back" to="/careers">
            <i className="fa-solid fa-arrow-left" aria-hidden="true"></i> All open positions
          </Link>
          <h1 className="aw-banner__title">{job.title}</h1>
          {job.facts.length > 0 && (
            <dl className="aw-job-facts">
              {job.facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>

      <section className="aw-section">
        <div className="aw-container aw-job-body">
          <div>
            {job.sections.map((s) => {
              const List = s.ordered ? "ol" : "ul";
              return (
                <section key={s.heading} className="aw-job-section">
                  <h2>{s.heading}</h2>
                  {s.paras?.map((p) => (
                    <p key={p.slice(0, 30)} className="aw-body">
                      {p}
                    </p>
                  ))}
                  {s.items && (
                    <List className="aw-job-list">
                      {s.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </List>
                  )}
                </section>
              );
            })}
          </div>

          <aside className="aw-job-apply">
            <h2>Apply for this role</h2>
            <p>Send your resume and a cover letter. The email opens with this role in the subject line.</p>
            <a className="aw-btn" href={`mailto:careers@ampliworks.com?subject=${subject}`}>
              Email your resume
            </a>
            <p className="aw-job-apply__mail">careers@ampliworks.com</p>
          </aside>
        </div>
      </section>
    </>
  );
}
