import React from "react";
import Marquee from "react-fast-marquee";
import oraclePartner from "../../img/oracle-partner-network-logo.png";
import zendesk from "../../img/ZendeskLogo.png";
import "./customers.css";
import l1 from "../../img/1.png";
import l2 from "../../img/2.png";
import l3 from "../../img/3.png";
import l4 from "../../img/4.png";
import l5 from "../../img/5.png";
import l6 from "../../img/6.png";
import l7 from "../../img/7.png";
import l8 from "../../img/8.png";
import l9 from "../../img/Natco-Logo.png";
import l10 from "../../img/bharat_forge.png";
import l11 from "../../img/solenis.png";
import l12 from "../../img/12_1.png";
import l13 from "../../img/sterlite1.png";

const logos = [
  [l1, "PVR"],
  [l2, "GMR"],
  [l3, "HCCB"],
  [l4, "7-Eleven"],
  [l5, "UltraTech Cement"],
  [l6, "United Spirits"],
  [l7, "MP Birla Group"],
  [l8, "Toyota"],
  [l12, "Diageo"],
  [l9, "Natco"],
  [l10, "Bharat Forge"],
  [l11, "Solenis"],
  [l13, "Sterlite Power"],
];

const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export default function Customers() {
  return (
    <section className="aw-section aw-clients" id="customers">
      <div className="aw-container">
        <h2 className="aw-heading aw-heading--center aw-heading--mark">Trusted by leading brands</h2>
      </div>
      <div className="aw-clients__strip">
        <Marquee speed={40} gradient gradientColor={[251, 252, 254]} pauseOnHover play={!reduceMotion}>
          {logos.map(([src, name]) => (
            <img key={name} className="aw-clients__logo" src={src} alt={name} loading="lazy" />
          ))}
        </Marquee>
      </div>

      <div className="aw-container aw-partners">
        <p>Partners</p>
        <span className="aw-partners__badge">UKG Partner</span>
        <img src={oraclePartner} alt="Oracle PartnerNetwork" loading="lazy" />
        <img src={zendesk} alt="Zendesk" loading="lazy" />
      </div>

      <figure className="aw-container aw-quote">
        <blockquote>
          I had a very pleasant experience with the AmpliWorks team on the complex HR transformation
          projects for our workforce. The team went to extra mile and finished the project before
          the agreed timelines. Every person involved in the project, from project managers to
          software developers, was thoroughly knowledgeable. However, there is always room for
          improvement, and I believe AmpliWorks could benefit from more transparency in their
          communication with customers. Overall, I would highly recommend this team of professionals
          to everyone who wants to take up the HR transformation initiatives.
        </blockquote>
        <figcaption>
          <img src={l3} alt="HCCB" loading="lazy" />
          <span>
            <strong>Narendra Kumar</strong>
            Head, Employee Relations and Compliance, HCCB (2017–2023)
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
