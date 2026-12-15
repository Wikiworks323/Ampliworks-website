import React from "react";
import { Link } from "react-router-dom";
import "./aboutUs.css";
import handshake from "../../img/opt/handshake.jpg";

// Home-page "About us" summary. The full story lives on /aboutUs (AboutPage).
export default function AboutUs() {
  return (
    <section className="aw-section" id="AboutUs">
      <div className="aw-container aw-about">
        <div>
          <h2 className="aw-heading aw-heading--mark">About us</h2>
          <p className="aw-body">
            Welcome to AmpliWorks, your trusted team for UKG/Kronos, SAP SuccessFactors, SAP, Oracle
            and Microsoft Dynamics 365 solutions. We deliver upgrades, migrations, implementations,
            customizations and support that help businesses achieve seamless integration, optimized
            performance and scalable growth.
          </p>
          <p className="aw-body">
            Our expertise spans mergers and acquisitions across domains, and industry verticals like
            manufacturing, supply chain, healthcare and retail, where effective ERP, HCM and CRM
            solutions are essential. From first consultation to ongoing support, our team makes sure
            your systems match your strategic goals and adapt as you grow.
          </p>
          <dl className="aw-stats">
            <div>
              <dt>Satisfied users</dt>
              <dd>200k+</dd>
            </div>
            <div>
              <dt>Experienced professionals, with commitment beyond contract</dt>
              <dd>80+</dd>
            </div>
            <div>
              <dt>Delivering HR and enterprise technology</dt>
              <dd>Since 2013</dd>
            </div>
          </dl>
          <Link className="aw-link" to="/aboutUs">
            Read our story
          </Link>
        </div>
        <img className="aw-about__img" src={handshake} alt="" loading="lazy" />
      </div>
    </section>
  );
}
