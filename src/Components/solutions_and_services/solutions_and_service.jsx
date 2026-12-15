import React from "react";
import { Link } from "react-router-dom";
import "./solutions_and_services.css";
import { servicesByGroup } from "../../data/services";
import { expertLink } from "../servicePage/servicePage";

// Home-page "Explore our services" section.
export default function SolutionsAndServices() {
  return (
    <section className="aw-section aw-section--navy" id="Solutions">
      <div className="aw-container">
        <div className="aw-services">
          <div className="aw-services__intro">
            <h2 className="aw-heading aw-heading--mark">Explore our services</h2>
            <p className="aw-lede">
              From UKG/Kronos and SAP SuccessFactors to SAP, Oracle, Microsoft
              Dynamics 365 and Snowflake, we implement, integrate and support
              the systems that run your workforce and your business.
            </p>
          </div>

          <ul className="aw-services__list">
            {[...servicesByGroup("hr"), ...servicesByGroup("platforms")].map((s) => (
              <li key={s.slug} className="aw-service">
                <h3 className="aw-service__title">{s.teaser}</h3>
                <ul className="aw-service__points">
                  {s.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <div className="aw-service__links">
                  <Link className="aw-service__more" to={s.path}>
                    Explore {s.short || s.nav} services
                  </Link>
                  <Link className="aw-service__expert" to={expertLink(s)}>
                    Talk to an expert
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="aw-services__more">
          <p className="aw-services__more-label">Also from AmpliWorks</p>
          <ul>
            {servicesByGroup("more").map((s) => (
              <li key={s.slug}>
                <Link to={s.path}>
                  <strong>{s.title}</strong>
                  <span>{s.highlights[0]}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
