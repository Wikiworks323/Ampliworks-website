import React from "react";
import "./executives.css";
import hanuman from "../../img/opt/hanuman.jpg";
import gopal from "../../img/opt/gopal.jpg";

const leaders = [
  {
    name: "Gopal Amin",
    role: "Chairman of the Board",
    img: gopal,
    linkedin: "https://www.linkedin.com/in/gopal-amin-b053a3a",
    bio: "A visionary leader and entrepreneur with over three decades of experience, Gopal Amin has driven growth and transformation for multiple companies, including Kirloskar Copeland and SLK Global. His expertise in scaling businesses and mentoring emerging entrepreneurs has been instrumental in building value-based organizations.",
  },
  {
    name: "Hanuman Chittem",
    role: "Chief Executive Officer",
    img: hanuman,
    linkedin: "https://www.linkedin.com/in/hanumanchittem",
    bio: "With more than 25 years of global experience, Hanuman Chittem is a digital transformation leader specializing in SAP, HR Tech and customer experience. His solutions mindset and focus on customer-centric strategy have made AmpliWorks a trusted partner, and his leadership continues to drive our mission to empower businesses worldwide.",
  },
];

export default function Executives() {
  return (
    <section className="aw-section aw-section--tint" id="leadership">
      <div className="aw-container">
        <h2 className="aw-heading">Meet our chairman and CEO</h2>
        <div className="aw-leaders">
          {leaders.map((l) => (
            <article key={l.name} className="aw-leader">
              <img className="aw-leader__img" src={l.img} alt={`Portrait of ${l.name}`} loading="lazy" />
              <div>
                <p className="aw-leader__role">{l.role}</p>
                <h3 className="aw-leader__name">{l.name}</h3>
                <p className="aw-leader__bio">{l.bio}</p>
                <a className="aw-link" href={l.linkedin} target="_blank" rel="noreferrer">
                  {l.name.split(" ")[0]} on LinkedIn
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
