import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, EffectFade, Pagination } from "swiper";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import "./hero.css";

// Hero photos from Unsplash (Unsplash License); sources in CONTENT_CHANGES.md.
import ukgImg from "../../img/opt/hero-ukg.jpg";
import s4Img from "../../img/opt/hero-s4.jpg";
import d365Img from "../../img/opt/hero-d365.jpg";
import oracleImg from "../../img/opt/hero-oracle.jpg";
import analyticsImg from "../../img/opt/hero-analytics.jpg";
import hcmImg from "../../img/opt/hero-hcm.jpg";

const slides = [
  {
    lead: "We are a",
    title: "UKG partner",
    body: "Workforce management on UKG, implemented and supported end to end by a team that has delivered UKG/Kronos for over a decade.",
    cta: "Explore UKG services",
    to: "/ukgSolutions",
    img: ukgImg,
  },
  {
    lead: "Achieve the best ROI with implementations of",
    title: "SAP ECC and S/4HANA",
    body: "Maximize business value with tailored implementation strategies that unlock efficiency and growth.",
    cta: "Explore S/4HANA services",
    to: "/solutions",
    img: s4Img,
  },
  {
    lead: "Optimize operations with our",
    title: "Microsoft Dynamics 365 expertise",
    body: "Streamline workflows with tailored Dynamics 365 solutions, and give teams the integration and analytics they need to grow.",
    cta: "Explore Dynamics 365 services",
    to: "/microsoftSolutions",
    img: d365Img,
  },
  {
    lead: "Achieve your digital transformation goals with",
    title: "Oracle Cloud",
    body: "From Fusion applications to OCI, we plan, implement and support Oracle Cloud so your business runs on one modern platform.",
    cta: "Explore Oracle services",
    to: "/oracleSolutions",
    img: oracleImg,
  },
  {
    lead: "Driving results with innovative analytics",
    title: "Analytics services",
    body: "Analytics is more than dashboards. It's about outcomes: faster decisions, leaner operations and smarter growth.",
    cta: "Explore analytics services",
    to: "/aspSolutions",
    img: analyticsImg,
  },
  {
    lead: "Transform your",
    title: "Human Capital Management",
    body: "Core HR, talent and payroll on SAP SuccessFactors and Oracle HCM, delivered by the team that has worked in HR technology since 2013.",
    cta: "Explore HCM services",
    to: "/hcmSolutions",
    img: hcmImg,
  },
];

const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export default function Hero() {
  const [swiper, setSwiper] = useState(null);
  const [playing, setPlaying] = useState(!reduceMotion);

  const togglePlay = () => {
    if (!swiper) return;
    if (playing) swiper.autoplay.stop();
    else swiper.autoplay.start();
    setPlaying(!playing);
  };

  return (
    <section className="aw-hero" aria-roledescription="carousel" aria-label="AmpliWorks services">
      <Swiper
        modules={[A11y, Autoplay, EffectFade, Pagination]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        onSwiper={setSwiper}
        autoplay={{ delay: 6000, pauseOnMouseEnter: true, disableOnInteraction: false }}
        onInit={(s) => reduceMotion && s.autoplay.stop()}
        pagination={{ clickable: true }}
        loop
        speed={700}
      >
        {slides.map((s, i) => (
          <SwiperSlide key={s.title}>
            <div className="aw-container aw-hero__grid">
              <div className="aw-hero__text">
                <p className="aw-hero__lead">{s.lead}</p>
                {i === 0 ? (
                  <h1 className="aw-hero__title">{s.title}</h1>
                ) : (
                  <h2 className="aw-hero__title">{s.title}</h2>
                )}
                <p className="aw-hero__body">{s.body}</p>
                <div className="aw-hero__actions aw-on-dark">
                  <Link className="aw-btn" to={s.to}>
                    {s.cta}
                  </Link>
                  <Link className="aw-btn aw-btn--ghost" to="/contactUs">
                    Talk to an expert
                  </Link>
                </div>
              </div>
              <img className="aw-hero__img" src={s.img} alt="" loading={i === 0 ? "eager" : "lazy"} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <button className="aw-hero__pause" onClick={togglePlay}>
        <i className={playing ? "fa-solid fa-pause" : "fa-solid fa-play"} aria-hidden="true"></i>
        <span className="aw-sr">{playing ? "Pause slideshow" : "Play slideshow"}</span>
      </button>
    </section>
  );
}
