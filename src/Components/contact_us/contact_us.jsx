import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { send } from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./contact_us.css";
import privacyPolicy from "../../docs/privacyAmpliworks.pdf";

const empty = { name: "", email: "", phone: "", company: "", topic: "", message: "" };
const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export default function ContactUs({ asPage = false }) {
  const [params] = useSearchParams();
  const [form, setForm] = useState({ ...empty, topic: params.get("topic") || "" });
  const [agreed, setAgreed] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValidEmail(form.email)) {
      setEmailError("Enter an email address like name@company.com.");
      return;
    }
    setEmailError("");
    setLoading(true);

    const payload = {
      subject: form.topic || `Enquiry from ${form.company}`,
      email: form.email,
      name: form.name,
      message: `
        Name: ${form.name} \n
        Email: ${form.email} \n
        Phone: ${form.phone || "-"} \n
        Company: ${form.company} \n
        Topic: ${form.topic || "-"} \n
        Message: ${form.message}
      `,
      to_name: "Ampliworks Team",
    };

    send("service_pp8zkil", "template_apoj14w", payload, "piFdp5IfrbeQZ9qA-")
      .then(
        () => {
          toast.success(`Thanks, ${form.name.split(" ")[0]}. Your message is with our team and we'll reply soon.`);
          setForm(empty);
          setAgreed(false);
        },
        () =>
          toast.error(
            "We couldn't send your message. Check your connection and try again, or email sales@ampliworks.com."
          )
      )
      .finally(() => setLoading(false));
  };

  const Heading = asPage ? "h1" : "h2";

  return (
    <section id="ContactUs" className="aw-section aw-contact-wrap">
      <div className="aw-container aw-contact">
        <div className="aw-contact__info">
          <Heading className="aw-heading aw-heading--mark">Contact us</Heading>
          <p className="aw-lede">
            Have a question or a project in mind? Fill out the form and our team will get back to you.
          </p>

          <dl className="aw-contact__details">
            <div>
              <dt>Head office</dt>
              <dd>
                AmpliWorks Technologies
                <br />
                1201 North Market Street, Suite 111, Wilmington, DE 19801
              </dd>
            </div>
            <div>
              <dt>Support hours</dt>
              <dd>Mon–Fri, 9:00 AM – 6:00 PM (EST)</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>
                <a href="tel:+13208533351">+1-320-853-3351</a> or{" "}
                <a href="tel:+13025585877">+1-302-558-5877</a>
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href="mailto:sales@ampliworks.com">sales@ampliworks.com</a>
              </dd>
            </div>
          </dl>
        </div>

        <form className="aw-form" onSubmit={handleSubmit}>
          <div className="aw-form__row">
            <label>
              Full name
              <input required autoComplete="name" value={form.name} onChange={update("name")} />
            </label>
            <label>
              Work email
              <input
                required
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={update("email")}
                aria-invalid={!!emailError}
                aria-describedby={emailError ? "email-error" : undefined}
              />
              {emailError && (
                <span id="email-error" className="aw-form__error">
                  {emailError}
                </span>
              )}
            </label>
          </div>
          <div className="aw-form__row">
            <label>
              <span>Phone <span className="aw-form__opt">(optional)</span></span>
              <input type="tel" autoComplete="tel" value={form.phone} onChange={update("phone")} />
            </label>
            <label>
              Company
              <input required autoComplete="organization" value={form.company} onChange={update("company")} />
            </label>
          </div>
          <label>
            <span>Topic <span className="aw-form__opt">(optional)</span></span>
            <input value={form.topic} onChange={update("topic")} placeholder="For example, SAP S/4HANA migration" />
          </label>
          <label>
            How can we help?
            <textarea required rows="5" value={form.message} onChange={update("message")} />
          </label>

          <label className="aw-form__consent">
            <input type="checkbox" checked={agreed} onChange={() => setAgreed(!agreed)} />
            <span>
              I agree to the{" "}
              <a className="aw-link" target="_blank" rel="noreferrer" href={privacyPolicy}>
                Privacy Policy
              </a>
            </span>
          </label>

          <button
            type="submit"
            className="aw-btn aw-form__submit"
            disabled={!agreed || loading}
          >
            {loading ? "Sending…" : "Send message"}
          </button>
        </form>
      </div>
      <ToastContainer position="top-center" style={{ marginTop: "80px" }} />
    </section>
  );
}
