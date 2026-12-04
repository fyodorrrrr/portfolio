"use client";

import { useState } from "react";
import SectionIntro from "./SectionIntro";

const FORM_ENDPOINT = "https://formsubmit.co/ajax/aquinojxse@gmail.com";

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [errors, setErrors] = useState({});

  const clearError = (field) => {
    if (!errors[field]) return;
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (status === "sending") return;

    const nextErrors = {};
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name) nextErrors.name = "Please enter your name.";
    if (!email) nextErrors.email = "Please enter your email address.";
    else if (!form.email.checkValidity()) nextErrors.email = "Please enter a valid email address.";
    if (!message) nextErrors.message = "Please add a short note about what you're building.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstField = Object.keys(nextErrors)[0];
      form.elements[firstField]?.focus();
      return;
    }

    setErrors({});

    // Honeypot: bots fill every field, humans never see this one.
    if (form._honey.value) return;

    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio contact from ${name}`,
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="entry" data-reveal>
      <SectionIntro
        note="Open to opportunities, collaborations, and the occasional good conversation."
        accent="open to opportunities"
      >
        contact me,
      </SectionIntro>

      <div className="contact-grid">
        <div>
          <p className="contact-lede">
            Have a project in mind, or just want to talk shop? I reply within a day.
          </p>

          <div className="contact-channels">
            <a href="mailto:aquinojxse@gmail.com">
              <span>aquinojxse@gmail.com</span>
              <span className="arrow" aria-hidden="true">↗</span>
            </a>
            <a href="https://www.linkedin.com/in/jose-aquino-a16884382/" target="_blank" rel="noreferrer">
              <span>LinkedIn — jose-aquino</span>
              <span className="arrow" aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href="https://github.com/fyodorrrrr" target="_blank" rel="noreferrer">
              <span>GitHub — fyodorrrrr</span>
              <span className="arrow" aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <input type="text" name="_honey" tabIndex="-1" autoComplete="off" className="hidden" aria-hidden="true" />

          <div className="form-field">
            <label htmlFor="contact-name">Your name</label>
            <input
              id="contact-name"
              type="text"
              name="name"
              autoComplete="name"
              required
              disabled={status === "sending"}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              onChange={() => clearError("name")}
            />
            {errors.name && <p id="contact-name-error" className="form-error">{errors.name}</p>}
          </div>
          <div className="form-field">
            <label htmlFor="contact-email">Your email</label>
            <input
              id="contact-email"
              type="email"
              name="email"
              autoComplete="email"
              required
              disabled={status === "sending"}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              onChange={() => clearError("email")}
            />
            {errors.email && <p id="contact-email-error" className="form-error">{errors.email}</p>}
          </div>
          <div className="form-field">
            <label htmlFor="contact-message">What are you building?</label>
            <textarea
              id="contact-message"
              name="message"
              rows="4"
              required
              disabled={status === "sending"}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "contact-message-error" : undefined}
              onChange={() => clearError("message")}
            ></textarea>
            {errors.message && <p id="contact-message-error" className="form-error">{errors.message}</p>}
          </div>

          <button
            type="submit"
            className="form-submit contact-submit"
            disabled={status === "sending"}
            aria-busy={status === "sending"}
          >
            <span>{status === "sending" ? "Sending…" : "Send note"}</span>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M3 10h14M11 4l6 6-6 6" />
            </svg>
          </button>

          <p className="form-status" role="status" aria-live="polite">
            {status === "sent" && "Thanks — I'll get back to you within a day."}
            {status === "error" && "Something went wrong. Try again, or email me directly."}
          </p>
        </form>
      </div>
    </section>
  );
}
