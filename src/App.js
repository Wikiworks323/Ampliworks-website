import "./App.css";
import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";

import TopBar from "./Components/topbar/topbar";
import Hero from "./Components/landing_pages/hero";
import Customers from "./Components/customers/customers";
import AboutUs from "./Components/about_us_page/aboutUs";
import SolutionsAndServices from "./Components/solutions_and_services/solutions_and_service";
import ContactUs from "./Components/contact_us/contact_us";
import Footer from "./Components/Footer/Footer";
import AboutPage from "./Components/aboutPage/aboutPage";
import ServicePage from "./Components/servicePage/servicePage";
import Careers from "./Components/careers/careers";
import JobPage from "./Components/jobPage/jobPage";
import { services } from "./data/services";
import { jobs } from "./data/jobs";

const titleFor = (pathname) => {
  const s = services.find((x) => x.path === pathname) || jobs.find((x) => x.path === pathname);
  if (s) return `${s.title} | AmpliWorks`;
  return (
    {
      "/aboutUs": "About us | AmpliWorks",
      "/careers": "Careers | AmpliWorks",
      "/contactUs": "Contact us | AmpliWorks",
    }[pathname] || "AmpliWorks | UKG, SuccessFactors, SAP, Oracle and Dynamics 365 services"
  );
};

// Scroll to top and set the document title on every route change.
function RouteEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = titleFor(pathname);
  }, [pathname]);
  return null;
}

const HomePage = () => (
  <>
    <Hero />
    <Customers />
    <AboutUs />
    <SolutionsAndServices />
    <ContactUs />
  </>
);

// Old URLs from the previous site, kept so existing links keep working.
const redirects = {
  "/hcm": "/hcmSolutions",
  "/kronos": "/ukgSolutions",
  "/sap": "/successFactors", // the old /sap page covered SAP SuccessFactors
  "/devServices": "/customSolutions",
  "/intelligent": "/customSolutions",
};

export default function App() {
  return (
    <Router basename={process.env.PUBLIC_URL}>
      <RouteEffects />
      <TopBar />
      <main id="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/aboutUs" element={<AboutPage />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contactUs" element={<ContactUs asPage />} />
          {services.map((s) => (
            <Route key={s.slug} path={s.path} element={<ServicePage service={s} />} />
          ))}
          {Object.entries(redirects).map(([from, to]) => (
            <Route key={from} path={from} element={<Navigate replace to={to} />} />
          ))}
          {jobs.map((j) => (
            <Route key={j.slug} path={j.path} element={<JobPage job={j} />} />
          ))}
          <Route path="*" element={<Navigate replace to="/" />} />
        </Routes>
      </main>
      <Footer />
      <a
        href="https://wa.me/+918618677877?text=Please%20write%20your%20query%20here%20and%20we%20will%20get%20back%20at%20the%20earliest"
        className="floating"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
      </a>
    </Router>
  );
}
