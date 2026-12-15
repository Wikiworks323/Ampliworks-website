import React from "react";
import { Link } from "react-router-dom";
import "./servicePage.css";

export const expertLink = (service) =>
  `/contactUs?topic=${encodeURIComponent(service.title)}`;

export default function ServicePage({ service }) {
  const { lead, title, image, intro, blocks, closing } = service;

  return (
    <>
      <section className="aw-banner">
        <div className="aw-container aw-banner__grid">
          <div>
            <p className="aw-banner__lead">{lead}</p>
            <h1 className="aw-banner__title">{title}</h1>
            <Link className="aw-btn" to={expertLink(service)}>
              Talk to an expert
            </Link>
          </div>
          <img className="aw-banner__img" src={image} alt="" />
        </div>
      </section>

      {intro && (
        <section className="aw-section aw-section--tint">
          <div className="aw-container">
            {intro.map((p) => (
              <p key={p.slice(0, 24)} className="aw-lede">
                {p}
              </p>
            ))}
          </div>
        </section>
      )}

      <section className="aw-section">
        <div className="aw-container aw-offers">
          {blocks.map((b) => (
            <article key={b.title} className="aw-offer">
              <div>
                <h2 className="aw-offer__title">{b.title}</h2>
                <p className="aw-body">{b.body}</p>
              </div>
              <div>
                <h3 className="aw-offer__label">Key benefits</h3>
                <ul className="aw-offer__list">
                  {b.benefits.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                {b.tech && (
                  <>
                    <h3 className="aw-offer__label">Technologies</h3>
                    <ul className="aw-chips">
                      {b.tech.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="aw-section aw-section--navy">
        <div className="aw-container aw-cta">
          <div>
            <h2 className="aw-heading">{closing?.title || `Plan your next step with ${title}`}</h2>
            <p className="aw-lede">
              {closing?.body ||
                "Tell us where you are today and what you need to achieve, and we'll connect you with the right consultant."}
            </p>
          </div>
          <Link className="aw-btn" to={expertLink(service)}>
            Talk to an expert
          </Link>
        </div>
      </section>
    </>
  );
}
