import React from "react";
import { Link } from "react-router-dom";
import "./aboutPage.css";
import Executives from "../executives/executives";
import boardroom from "../../img/opt/boardroom.jpg";

const principles = [
  ["Customer-centricity", "We start from our clients' business goals and measure ourselves by their outcomes."],
  ["Innovation", "We bring new technology and better ways of working to every engagement."],
  ["Integrity", "We say what we will do, do what we say, and stay transparent along the way."],
  ["Collaboration", "We work as one team with our clients, partners and each other."],
  ["Excellence", "We hold our delivery to a high standard, from first workshop to ongoing support."],
  ["Sustainability", "We build solutions, and relationships, that last."],
];

export default function AboutPage() {
  return (
    <>
      <section className="aw-banner">
        <div className="aw-container aw-banner__grid">
          <div>
            <p className="aw-banner__lead">About AmpliWorks</p>
            <h1 className="aw-banner__title">Building dreams, inspiring futures</h1>
          </div>
          <img className="aw-banner__img" src={boardroom} alt="" />
        </div>
      </section>

      <section className="aw-section">
        <div className="aw-container aw-story">
          <h2 className="aw-heading">Our story</h2>
          <div>
            <p className="aw-body">
              AmpliWorks is headquartered in Wilmington, Delaware, with a delivery presence in
              Bengaluru, India, and is a wholly owned subsidiary of Onusworks Software, established in
              2013. We began as a boutique HR Tech firm addressing niche needs in human resource
              technology. Over the years we expanded into ERP solutions (SAP, Oracle and Microsoft
              Dynamics 365), data and analytics, artificial intelligence, testing and QA, and custom
              application development.
            </p>
            <p className="aw-body">
              Our journey began with a small team. Today we are a trusted enterprise IT solutions
              provider with more than 80 experienced professionals and 200,000+ satisfied users of
              the systems we deliver, and a commitment beyond contract. Our consultants deliver
              consulting, implementation, rollouts,
              migration, upgrades, integration and DevOps. We serve discrete and process
              manufacturing, healthcare, retail, hospitality, distribution, fintech and eCommerce.
            </p>
          </div>
        </div>
      </section>

      <section className="aw-section aw-section--navy">
        <div className="aw-container aw-purpose">
          <article>
            <p className="aw-purpose__label">Our mission</p>
            <h2 className="aw-purpose__title">Empowering business for excellence</h2>
            <p className="aw-body">
              Our mission is to empower businesses through transformative digital solutions,
              innovative enterprise software and exceptional IT services. We deliver excellence by
              aligning technology with our customers' goals to enable sustainable growth and
              operational efficiency.
            </p>
          </article>
          <article>
            <p className="aw-purpose__label">Our vision</p>
            <h2 className="aw-purpose__title">Enabling organizations to soar higher</h2>
            <p className="aw-body">
              To be a global leader in enterprise IT solutions and services, driving digital
              transformation and helping organizations reach their highest potential. We aim to create
              a future where technology inspires innovation, fosters collaboration and drives
              measurable results for businesses worldwide.
            </p>
          </article>
        </div>
      </section>

      <section className="aw-section">
        <div className="aw-container">
          <h2 className="aw-heading">Our principles</h2>
          <dl className="aw-principles">
            {principles.map(([title, body]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Executives />

      <section className="aw-section">
        <div className="aw-container aw-join">
          <div>
            <h2 className="aw-heading">Join our dynamic team</h2>
            <p className="aw-lede">
              Are you fueled by innovation and thrive in a collaborative environment? We're looking
              for passionate changemakers across roles and functions. Let's build something
              extraordinary together.
            </p>
          </div>
          <div className="aw-join__actions">
            <Link className="aw-btn" to="/careers">
              See open positions
            </Link>
            <a className="aw-link" href="mailto:careers@ampliworks.com">
              careers@ampliworks.com
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
