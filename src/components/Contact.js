import React, { useState } from "react";

const PHONE_NUMBER = "+919767881122";
const WHATSAPP_NUMBER = "919767881122";
const EMAIL_ADDRESS = "shubhambhatt900@gmail.com";
const BUSINESS_ADDRESS =
  "S No. 66/6/1/1/7, Santosh Nagar, Near Panzar Pol, Katraj, Pune, Maharashtra 411046";

function PhoneIcon({ size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.68 2.8a2 2 0 0 1-.45 2.11L8.07 9.93a16 16 0 0 0 6 6l1.3-1.27a2 2 0 0 1 2.11-.45c.9.33 1.84.56 2.8.68A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

function WhatsAppIcon({ size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.8 11.8 0 0 0 12.13 0C5.56 0 .21 5.34.21 11.91c0 2.1.55 4.15 1.6 5.96L.1 24l6.29-1.65a11.93 11.93 0 0 0 5.73 1.46h.01c6.57 0 11.91-5.34 11.91-11.91a11.82 11.82 0 0 0-3.52-8.42ZM12.13 21.8a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.73.98.99-3.64-.24-.37a9.84 9.84 0 0 1-1.52-5.27c0-5.48 4.46-9.94 9.93-9.94a9.87 9.87 0 0 1 7.03 2.91 9.87 9.87 0 0 1 2.91 7.03c0 5.48-4.46 9.94-9.94 9.94Zm5.45-7.44c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.31 1.27.5 1.71.64.72.23 1.38.2 1.9.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

function MailIcon({ size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function MapPinIcon({ size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function ClockIcon({ size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function ArrowIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

function DrumIcon({ size = 28 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 6c0-1.1 3.1-2 7-2s7 .9 7 2v12c0 1.1-3.1 2-7 2s-7-.9-7-2V6Z" />
      <ellipse cx="12" cy="6" rx="7" ry="2" />
      <path d="M5 18c0-1.1 3.1-2 7-2s7 .9 7 2M5 9l14 6M19 9 5 15" />
    </svg>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    eventType: "",
    eventDate: "",
    location: "",
    message: "",
  });

  const [formError, setFormError] = useState("");

  const updateField = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (formError) {
      setFormError("");
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.name.trim() || !formData.phone.trim()) {
      setFormError("Please enter your name and phone number.");
      return;
    }

    const message = [
      "Hello! I would like to enquire about your Punjabi Dholwala services.",
      "",
      `Name: ${formData.name.trim()}`,
      `Phone: ${formData.phone.trim()}`,
      `Event Type: ${formData.eventType || "Not specified"}`,
      `Event Date: ${formData.eventDate || "Not specified"}`,
      `Event Location: ${formData.location.trim() || "Not specified"}`,
      `Message: ${formData.message.trim() || "No additional details"}`,
    ].join("\n");

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hello! I would like to enquire about your Punjabi Dholwala services."
  )}`;

  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    BUSINESS_ADDRESS
  )}`;

  return (
    <main className="contact-page">
      <style>{`
        .contact-page {
          --contact-navy: #101d3a;
          --contact-orange: #f28c28;
          --contact-cream: #fffaf2;
          --contact-text: #252b38;
          background: var(--contact-cream);
          color: var(--contact-text);
          min-height: 100vh;
          padding-bottom: 70px;
          font-family: inherit;
        }

        .contact-page * {
          box-sizing: border-box;
        }

        .contact-hero {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          min-height: 310px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 70px 20px;
          color: #fff;
          text-align: center;
          background:
            radial-gradient(ellipse at 12% 20%, rgba(242,140,40,.22), transparent 40%),
            radial-gradient(ellipse at 90% 85%, rgba(242,140,40,.14), transparent 40%),
            var(--contact-navy);
        }

        .contact-hero::before,
        .contact-hero::after {
          content: "";
          position: absolute;
          z-index: -1;
          width: 220px;
          height: 220px;
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 50%;
          animation: contactFloat 8s ease-in-out infinite;
        }

        .contact-hero::before {
          top: -100px;
          left: -65px;
          box-shadow: 0 0 0 25px rgba(255,255,255,.025),
                      0 0 0 50px rgba(255,255,255,.02);
        }

        .contact-hero::after {
          bottom: -135px;
          right: -35px;
          animation-delay: -3s;
        }

        @keyframes contactFloat {
          0%, 100% { transform: translateY(0) rotate(0); }
          50% { transform: translateY(-14px) rotate(8deg); }
        }

        .contact-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          margin-bottom: 17px;
          color: #ffc078;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 3px;
          text-transform: uppercase;
        }

        .contact-eyebrow::before,
        .contact-eyebrow::after {
          content: "";
          width: 24px;
          height: 2px;
          background: var(--contact-orange);
        }

        .contact-hero h1 {
          margin: 0;
          color: #fff;
          font-size: clamp(38px, 6vw, 64px);
          line-height: 1.08;
          font-weight: 900;
          letter-spacing: -1.8px;
        }

        .contact-hero h1 span {
          color: var(--contact-orange);
        }

        .contact-hero p {
          max-width: 600px;
          margin: 19px auto 0;
          color: rgba(255,255,255,.78);
          font-size: 16px;
          line-height: 1.8;
        }

        .contact-container {
          width: min(1160px, calc(100% - 40px));
          margin: 0 auto;
          padding-top: 58px;
        }

        .contact-intro {
          max-width: 690px;
          margin: 0 auto 40px;
          text-align: center;
        }

        .contact-intro h2 {
          margin: 0 0 12px;
          color: var(--contact-navy);
          font-size: clamp(26px, 4vw, 38px);
          font-weight: 900;
          letter-spacing: -.8px;
        }

        .contact-intro p {
          margin: 0;
          color: #697080;
          font-size: 15px;
          line-height: 1.8;
        }

        .contact-layout {
          display: grid;
          grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr);
          align-items: stretch;
          gap: 28px;
        }

        .contact-info-panel {
          position: relative;
          overflow: hidden;
          padding: 35px;
          border-radius: 22px;
          color: white;
          background:
            radial-gradient(circle at 100% 0, rgba(242,140,40,.22), transparent 38%),
            var(--contact-navy);
          box-shadow: 0 12px 34px rgba(16,29,58,.1);
        }

        .contact-info-panel::after {
          content: "";
          position: absolute;
          right: -75px;
          bottom: -90px;
          width: 220px;
          height: 220px;
          border: 1px solid rgba(255,255,255,.1);
          border-radius: 50%;
          box-shadow: 0 0 0 22px rgba(255,255,255,.025),
                      0 0 0 44px rgba(255,255,255,.02);
          pointer-events: none;
        }

        .contact-info-panel h3 {
          margin: 0 0 12px;
          color: #fff;
          font-size: 27px;
          font-weight: 900;
          line-height: 1.3;
        }

        .contact-info-panel > p {
          margin: 0 0 30px;
          color: rgba(255,255,255,.73);
          font-size: 14px;
          line-height: 1.8;
        }

        .contact-details {
          display: grid;
          gap: 23px;
        }

        .contact-detail {
          display: flex;
          align-items: flex-start;
          gap: 15px;
          min-width: 0;
        }

        .contact-detail-icon {
          display: grid;
          place-items: center;
          flex-shrink: 0;
          width: 48px;
          height: 48px;
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 13px;
          color: #ffc078;
          background: rgba(255,255,255,.07);
        }

        .contact-detail-content {
          min-width: 0;
          padding-top: 3px;
        }

        .contact-detail-content h4 {
          margin: 0 0 6px;
          color: rgba(255,255,255,.65);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .contact-detail-content a,
        .contact-detail-content p {
          display: inline-block;
          margin: 0;
          color: #fff;
          font-size: 14px;
          line-height: 1.7;
          text-decoration: none;
          overflow-wrap: anywhere;
        }

        .contact-detail-content a:hover {
          color: #ffc078;
        }

        .contact-info-actions {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-top: 32px;
        }

        .contact-action {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          min-height: 48px;
          padding: 12px 14px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 10px;
          color: #fff;
          background: rgba(255,255,255,.07);
          font-size: 13px;
          font-weight: 800;
          text-align: center;
          text-decoration: none;
          transition: background .25s ease, transform .25s ease;
        }

        .contact-action:hover {
          transform: translateY(-3px);
          background: rgba(255,255,255,.14);
        }

        .contact-action.primary {
          border-color: var(--contact-orange);
          background: var(--contact-orange);
        }

        .contact-action.primary:hover {
          background: #e87916;
        }

        .contact-form-panel {
          padding: 35px;
          border: 1px solid #efebe4;
          border-radius: 22px;
          background: #fff;
          box-shadow: 0 12px 34px rgba(16,29,58,.055);
        }

        .contact-form-heading {
          margin-bottom: 26px;
        }

        .contact-form-heading h3 {
          margin: 0 0 9px;
          color: var(--contact-navy);
          font-size: 26px;
          font-weight: 900;
        }

        .contact-form-heading p {
          margin: 0;
          color: #777e8b;
          font-size: 14px;
          line-height: 1.7;
        }

        .contact-form {
          display: grid;
          gap: 18px;
        }

        .contact-form-row {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 15px;
        }

        .contact-field {
          display: flex;
          flex-direction: column;
          gap: 8px;
          min-width: 0;
        }

        .contact-field label {
          color: var(--contact-navy);
          font-size: 13px;
          font-weight: 800;
        }

        .contact-field input,
        .contact-field select,
        .contact-field textarea {
          width: 100%;
          min-width: 0;
          padding: 13px 14px;
          border: 1px solid #e5e6ea;
          border-radius: 9px;
          outline: none;
          color: var(--contact-text);
          background: #fff;
          font: inherit;
          font-size: 14px;
          transition: border-color .2s ease, box-shadow .2s ease;
        }

        .contact-field input,
        .contact-field select {
          min-height: 47px;
        }

        .contact-field textarea {
          min-height: 112px;
          resize: vertical;
          line-height: 1.6;
        }

        .contact-field input:focus,
        .contact-field select:focus,
        .contact-field textarea:focus {
          border-color: var(--contact-orange);
          box-shadow: 0 0 0 3px rgba(242,140,40,.12);
        }

        .contact-field input::placeholder,
        .contact-field textarea::placeholder {
          color: #a0a5af;
        }

        .contact-error {
          margin: 0;
          color: #b42318;
          font-size: 13px;
          font-weight: 700;
        }

        .contact-submit {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 11px;
          width: 100%;
          min-height: 52px;
          padding: 14px 20px;
          border: 0;
          border-radius: 10px;
          color: #fff;
          background: var(--contact-orange);
          font: inherit;
          font-size: 14px;
          font-weight: 900;
          cursor: pointer;
          transition: background .25s ease, transform .25s ease;
        }

        .contact-submit:hover {
          background: #e87916;
          transform: translateY(-2px);
        }

        .contact-form-note {
          margin: -5px 0 0;
          color: #858b96;
          font-size: 12px;
          line-height: 1.7;
          text-align: center;
        }

        .contact-bottom {
          margin-top: 55px;
          padding: 30px;
          border: 1px solid #f0e5d5;
          border-radius: 18px;
          background: #fff5e8;
          text-align: center;
        }

        .contact-bottom-icon {
          display: grid;
          place-items: center;
          width: 55px;
          height: 55px;
          margin: 0 auto 14px;
          border-radius: 16px;
          color: #fff;
          background: var(--contact-orange);
          animation: contactDrumPulse 2.5s ease-in-out infinite;
        }

        @keyframes contactDrumPulse {
          0%, 100% { transform: rotate(0) scale(1); }
          8% { transform: rotate(-5deg) scale(1.04); }
          16% { transform: rotate(5deg) scale(1.04); }
          24% { transform: rotate(0) scale(1); }
        }

        .contact-bottom h3 {
          margin: 0 0 9px;
          color: var(--contact-navy);
          font-size: 24px;
          font-weight: 900;
        }

        .contact-bottom p {
          max-width: 600px;
          margin: 0 auto 21px;
          color: #697080;
          font-size: 14px;
          line-height: 1.8;
        }

        .contact-bottom .contact-action {
          display: inline-flex;
          border: 0;
          padding: 14px 23px;
          color: #fff;
          background: var(--contact-navy);
        }

        .contact-bottom .contact-action:hover {
          background: #1b2d54;
        }

        @media (max-width: 900px) {
          .contact-layout {
            grid-template-columns: 1fr;
          }

          .contact-info-panel,
          .contact-form-panel {
            padding: 30px;
          }
        }

        @media (max-width: 600px) {
          .contact-hero {
            min-height: 260px;
            padding: 58px 18px;
          }

          .contact-hero h1 {
            letter-spacing: -1px;
          }

          .contact-hero p {
            font-size: 14px;
          }

          .contact-container {
            width: calc(100% - 28px);
            padding-top: 38px;
          }

          .contact-intro {
            margin-bottom: 28px;
          }

          .contact-info-panel,
          .contact-form-panel {
            padding: 23px 19px;
            border-radius: 16px;
          }

          .contact-info-panel h3,
          .contact-form-heading h3 {
            font-size: 23px;
          }

          .contact-info-actions {
            grid-template-columns: 1fr;
          }

          .contact-form-row {
            grid-template-columns: 1fr;
            gap: 18px;
          }

          .contact-bottom {
            margin-top: 35px;
            padding: 25px 18px;
          }

          .contact-bottom h3 {
            font-size: 21px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .contact-page *,
          .contact-page *::before,
          .contact-page *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <section className="contact-hero">
        <div className="contact-eyebrow">Let's Connect</div>

        <h1>
          Contact <span>Us</span>
        </h1>

        <p>
          Planning a wedding, baraat, or special celebration? Get in touch
          with us and let's bring the energy of Punjabi dhol to your event.
        </p>
      </section>

      <section className="contact-container">
        <div className="contact-intro">
          <h2>Let's Make It Memorable</h2>
          <p>
            Tell us about your upcoming event. Contact us directly or send
            your enquiry through the form, and we'll help you plan your
            celebration.
          </p>
        </div>

        <div className="contact-layout">
          <section className="contact-info-panel">
            <h3>Get in Touch</h3>
            <p>
              We're here to help you plan an energetic and memorable
              celebration with our traditional Punjabi dhol and wedding
              services.
            </p>

            <div className="contact-details">
              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <PhoneIcon />
                </div>

                <div className="contact-detail-content">
                  <h4>Call Us</h4>
                  <a href={`tel:${PHONE_NUMBER}`}>{PHONE_NUMBER}</a>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <MailIcon />
                </div>

                <div className="contact-detail-content">
                  <h4>Email Us</h4>
                  <a href={`mailto:${EMAIL_ADDRESS}`}>
                    {EMAIL_ADDRESS}
                  </a>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <MapPinIcon />
                </div>

                <div className="contact-detail-content">
                  <h4>Our Location</h4>
                  <a
                    href={mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {BUSINESS_ADDRESS}
                  </a>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <ClockIcon />
                </div>

                <div className="contact-detail-content">
                  <h4>Enquiries</h4>
                  <p>Contact us to discuss your event date and requirements.</p>
                </div>
              </div>
            </div>

            <div className="contact-info-actions">
              <a className="contact-action primary" href={`tel:${PHONE_NUMBER}`}>
                <PhoneIcon size={19} />
                Call Now
              </a>

              <a
                className="contact-action"
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon size={19} />
                WhatsApp Us
              </a>
            </div>
          </section>

          <section className="contact-form-panel">
            <div className="contact-form-heading">
              <h3>Send an Enquiry</h3>
              <p>
                Share a few details about your celebration. Your enquiry will
                open in WhatsApp so you can send it directly to us.
              </p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="contact-name">Your Name *</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={updateField}
                    autoComplete="name"
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-phone">Phone Number *</label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={updateField}
                    autoComplete="tel"
                    required
                  />
                </div>
              </div>

              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="contact-event">Event Type</label>
                  <select
                    id="contact-event"
                    name="eventType"
                    value={formData.eventType}
                    onChange={updateField}
                  >
                    <option value="">Select event type</option>
                    <option value="Wedding">Wedding</option>
                    <option value="Baraat">Baraat</option>
                    <option value="Punjabi Dhol">Punjabi Dhol</option>
                    <option value="Bhangra Dance">Bhangra Dance</option>
                    <option value="Corporate Event">Corporate Event</option>
                    <option value="Birthday Party">Birthday Party</option>
                    <option value="Religious Celebration">
                      Religious Celebration
                    </option>
                    <option value="Other Event">Other Event</option>
                  </select>
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-date">Event Date</label>
                  <input
                    id="contact-date"
                    name="eventDate"
                    type="date"
                    value={formData.eventDate}
                    onChange={updateField}
                  />
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-location">Event Location</label>
                <input
                  id="contact-location"
                  name="location"
                  type="text"
                  placeholder="City or venue name"
                  value={formData.location}
                  onChange={updateField}
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">Tell Us About Your Event</label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Which services are you interested in? Tell us about your plans..."
                  value={formData.message}
                  onChange={updateField}
                />
              </div>

              {formError && (
                <p className="contact-error" role="alert">
                  {formError}
                </p>
              )}

              <button className="contact-submit" type="submit">
                <WhatsAppIcon size={20} />
                Send Enquiry on WhatsApp
                <ArrowIcon size={18} />
              </button>

              <p className="contact-form-note">
                Your details will be added to a WhatsApp message for you to
                review and send. This form does not send information
                automatically.
              </p>
            </form>
          </section>
        </div>

        <section className="contact-bottom">
          <div className="contact-bottom-icon">
            <DrumIcon size={30} />
          </div>

          <h3>Bring the Dhol. Bring the Celebration!</h3>
          <p>
            Make your wedding, baraat, or special event unforgettable with
            the vibrant rhythm of Punjabi dhol. Contact us to discuss your
            requirements.
          </p>

          <a
            className="contact-action"
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon size={20} />
            Chat With Us
            <ArrowIcon size={18} />
          </a>
        </section>
      </section>
    </main>
  );
}