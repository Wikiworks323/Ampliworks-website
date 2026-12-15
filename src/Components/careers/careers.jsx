import React from "react";
import { Link } from "react-router-dom";
import "./careers.css";
import { jobs } from "../../data/jobs";

const reasons = [
  {
    title: "Innovation at the core",
    body: "Join a team that thrives on new technology and pushes the boundaries of what's possible. AmpliWorks works at the forefront of ERP, HCM, data and AI transformation.",
  },
  {
    title: "Global impact",
    body: "Contribute to projects with global reach. With offices in Wilmington, Delaware and Bangalore, India, we serve clients around the clock, so you work on diverse and challenging assignments.",
  },
  {
    title: "Professional growth",
    body: "We are committed to the growth of our people, with continuous learning opportunities and a culture that encourages new skills and career progression.",
  },
  {
    title: "Inclusive culture",
    body: "Join a diverse and inclusive workplace where every team member is valued. Diverse perspectives drive innovation, and we make sure everyone can contribute and thrive.",
  },
];

export default function Careers() {
  return (
    <>
      <section className="aw-section">
        <div className="aw-container aw-careers-intro">
          <h1 className="aw-heading aw-heading--mark">Careers</h1>
          <p className="aw-lede">
            At AmpliWorks Technologies, we foster a work environment that nurtures innovation,
            collaboration and professional growth. Our excellence shows in the solutions we deliver
            and in the team that makes them possible, with a commitment beyond contract.
          </p>
        </div>
      </section>

      <section className="aw-section aw-section--tint">
        <div className="aw-container">
          <h2 className="aw-heading">Why choose AmpliWorks</h2>
          <dl className="aw-reasons">
            {reasons.map((r) => (
              <div key={r.title}>
                <dt>{r.title}</dt>
                <dd>{r.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="aw-section" id="openings">
        <div className="aw-container">
          <h2 className="aw-heading">Open positions</h2>
          <ul className="aw-jobs">
            {jobs.map((j) => (
              <li key={j.slug}>
                <Link to={j.path} className="aw-job">
                  <span className="aw-job__title">{j.title}</span>
                  <span className="aw-job__summary">{j.summary}</span>
                  <span className="aw-job__cta">View role</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="aw-section aw-section--navy">
        <div className="aw-container aw-cta">
          <div>
            <h2 className="aw-heading">How to apply</h2>
            <p className="aw-lede">
              Send your resume and a cover letter to careers@ampliworks.com. Amplify your career with
              AmpliWorks, where innovation meets excellence.
            </p>
          </div>
          <a className="aw-btn" href="mailto:careers@ampliworks.com">
            Email your resume
          </a>
        </div>
      </section>
    </>
  );
}
