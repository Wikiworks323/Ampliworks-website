import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";
import { servicesByGroup } from "../../data/services";
import privacyPolicy from "../../docs/privacyAmpliworks.pdf";

const services = ["hr", "platforms", "more"].flatMap((g) => servicesByGroup(g));

export default function Footer() {
  return (
    <footer className="aw-footer">
      <div className="aw-container aw-footer__grid">
        <div>
          <p className="aw-footer__title">Quick links</p>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/aboutUs">About us</Link></li>
            <li><Link to="/careers">Careers</Link></li>
            <li><Link to="/contactUs">Contact us</Link></li>
            <li>
              <a href={privacyPolicy} target="_blank" rel="noreferrer">Privacy Policy</a>
            </li>
          </ul>
        </div>
        <div>
          <p className="aw-footer__title">Services</p>
          <ul className="aw-footer__cols">
            {services.map((s) => (
              <li key={s.slug}><Link to={s.path}>{s.nav}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="aw-footer__title">Get in touch</p>
          <address>
            AmpliWorks Technologies
            <br />
            1201 North Market Street, Suite 111, Wilmington, DE 19801
          </address>
          <ul>
            <li><a href="mailto:sales@ampliworks.com">sales@ampliworks.com</a></li>
            <li>
              <a href="tel:+13208533351">+1-320-853-3351</a> or{" "}
              <a href="tel:+13025585877">+1-302-558-5877</a>
            </li>
            <li>
              <a href="https://in.linkedin.com/company/ampliworks-technologies" target="_blank" rel="noreferrer">
                AmpliWorks on LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="aw-container aw-footer__base">
        <p>© {new Date().getFullYear()} AmpliWorks Technologies. All rights reserved.</p>
      </div>
    </footer>
  );
}
