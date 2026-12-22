
import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Footer() {
  const navigate = useNavigate();

  const phoneNumber = "9767881122";
  const whatsappNumber = "919767881122";
  const email = "shubhambhatt900@gmail.com";

  const address =
    "S No. 66/6/1/1/7, Santosh Nagar, Near Panzar Pol, Katraj, Pune, Maharashtra 411046";

  const services = [
    "Dhol Player",
    "Wedding Dhol",
    "Bhangra Dance",
    "Baraat with DJ",
    "Ghodi Baggi",
    "Vintage Car Rent",
  ];

  const quickLinks = [
  { label: "Home", path: "/" },
  { label: "Services", path: "/services" },
  { label: "Gallery", path: "/gallery" },
  { label: "Contact Us", path: "/contact" },

  // SEO Pages
  { label: "About Us", path: "/about-dhol-players-pune" },
  { label: "Dhol Players in Pune", path: "/dhol-players-in-pune" },
  {
    label: "Wedding & Sangeet Dhol",
    path: "/dhol-players-for-wedding-sangeet-pune",
  },
  {
    label: "Festivals & Cultural Events",
    path: "/dhol-players-for-festival-cultural-events-pune",
  },
  {
    label: "Corporate Events",
    path: "/dhol-players-for-corporate-events-pune",
  },
  {
    label: "Birthday & Private Celebrations",
    path: "/dhol-players-for-birthday-private-celebrations-pune",
  },
  {
    label: "Religious & Traditional Ceremonies",
    path: "/dhol-players-for-religious-traditional-ceremonies-pune",
  },
];

  const openWhatsApp = () => {
    const message = encodeURIComponent(
      "Hello Punjabi Dholwala! I would like to enquire about your services and booking."
    );

    window.open(
      `https://wa.me/${whatsappNumber}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <>
      <style>{`
        .pd-footer,
        .pd-footer * {
          box-sizing: border-box;
        }

        .pd-footer {
          --navy: #082e5d;
          --navy-dark: #051f40;
          --orange: #f36b08;
          --gold: #ffbd60;
          --cream: #fffaf1;

          position: relative;
          width: 100%;
          overflow: hidden;
          color: #fff;
          background: var(--navy);
          font-family: "DM Sans", "Segoe UI", Arial, sans-serif;
          font-size: 16px;
        }

        .pd-footer a {
          color: inherit;
          text-decoration: none;
        }

        .pd-footer button {
          font: inherit;
        }

        .pd-footer button:focus-visible,
        .pd-footer a:focus-visible {
          outline: 3px solid var(--gold);
          outline-offset: 4px;
        }

        /* BOOKING BANNER */

        .pd-footer-cta {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 35px;
          padding: 42px max(6%, calc((100% - 1380px) / 2));
          overflow: hidden;
          background: linear-gradient(
            110deg,
            #ed5900,
            #ff7900 52%,
            #f36b08
          );
        }

        .pd-footer-cta::before {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          background:
            radial-gradient(
              circle at 8% 0%,
              rgba(255, 225, 174, 0.25),
              transparent 35%
            ),
            radial-gradient(
              circle at 95% 100%,
              rgba(255, 190, 83, 0.2),
              transparent 32%
            );
        }

        .pd-footer-cta-content,
        .pd-footer-cta-actions {
          position: relative;
          z-index: 1;
        }

        .pd-footer-eyebrow {
          display: inline-block;
          margin-bottom: 10px;
          color: #ffebd0;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.17em;
          text-transform: uppercase;
        }

        .pd-footer-cta h2 {
          margin: 0 0 12px;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(30px, 3.1vw, 43px);
          font-weight: 700;
          line-height: 1.2;
          letter-spacing: -0.025em;
        }

        .pd-footer-cta p {
          max-width: 680px;
          margin: 0;
          color: #fff7ee;
          font-size: 17px;
          line-height: 1.8;
        }

        .pd-footer-cta-actions {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          gap: 14px;
        }

        .pd-footer-cta-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 13px;
          min-height: 58px;
          padding: 0 29px;
          border: 1px solid #fff;
          border-radius: 100px;
          background: #fffaf1;
          color: var(--orange) !important;
          font-size: 16px;
          font-weight: 800;
          white-space: nowrap;
          cursor: pointer;
          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease,
            background 0.3s ease;
        }

        .pd-footer-cta-btn:hover {
          transform: translateY(-4px);
          background: #fff;
          box-shadow: 0 12px 28px rgba(95, 34, 0, 0.23);
        }

        .pd-footer-cta-btn span {
          font-size: 24px;
          transition: transform 0.3s ease;
        }

        .pd-footer-cta-btn:hover span {
          transform: translateX(5px);
        }

        /* MAIN FOOTER */

        .pd-footer-main {
          padding: 76px max(6%, calc((100% - 1380px) / 2)) 60px;
          background:
            radial-gradient(
              ellipse at 0% 0%,
              rgba(255, 170, 61, 0.08),
              transparent 36%
            ),
            linear-gradient(145deg, #082e5d, #062449);
        }

        .pd-footer-grid {
          display: grid;
          grid-template-columns: 1.45fr 0.85fr 1.05fr 1.35fr;
          gap: 48px;
        }

        /* BRAND */

        .pd-footer-brand {
          min-width: 0;
        }

        .pd-footer-logo {
          display: inline-flex;
          align-items: center;
          width: min(100%, 310px);
          height: 108px;
          margin: -12px 0 17px;
          padding: 5px;
          overflow: hidden;
          border-radius: 10px;
          background: #fff;
          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }

        .pd-footer-logo:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.18);
        }

        .pd-footer-logo img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .pd-footer-description {
          max-width: 390px;
          margin: 10px 0 27px;
          color: #d4e0ef;
          font-size: 16px;
          line-height: 1.95;
        }

        .pd-footer-socials {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .pd-footer-social {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          min-height: 47px;
          padding: 0 17px;
          border: 1px solid rgba(255, 255, 255, 0.23);
          border-radius: 100px;
          background: rgba(255, 255, 255, 0.06);
          color: #fff !important;
          font-size: 14px;
          font-weight: 750;
          cursor: pointer;
          transition:
            transform 0.25s ease,
            background 0.25s ease,
            border-color 0.25s ease;
        }

        .pd-footer-social:hover {
          transform: translateY(-3px);
          border-color: var(--gold);
          background: rgba(255, 189, 96, 0.15);
        }

        .pd-footer-social svg {
          width: 20px;
          height: 20px;
          flex-shrink: 0;
        }

        /* COLUMN HEADINGS */

        .pd-footer-heading {
          position: relative;
          margin: 0 0 30px;
          padding-bottom: 17px;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 24px;
          font-weight: 700;
          line-height: 1.3;
        }

        .pd-footer-heading::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          width: 48px;
          height: 3px;
          border-radius: 10px;
          background: linear-gradient(90deg, var(--orange), var(--gold));
          transition: width 0.3s ease;
        }

        .pd-footer-column:hover .pd-footer-heading::after {
          width: 78px;
        }

        /* QUICK LINKS AND SERVICES */

        .pd-footer-links {
          display: flex;
          flex-direction: column;
          gap: 17px;
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .pd-footer-link {
          display: inline-flex;
          align-items: center;
          gap: 11px;
          width: fit-content;
          padding: 0;
          border: 0;
          background: transparent;
          color: #d4e0ef;
          font-size: 16px;
          font-weight: 500;
          line-height: 1.6;
          text-align: left;
          cursor: pointer;
          transition:
            color 0.25s ease,
            transform 0.25s ease;
        }

        .pd-footer-link::before {
          content: "›";
          color: var(--gold);
          font-size: 25px;
          line-height: 1;
          transition: transform 0.25s ease;
        }

        .pd-footer-link:hover {
          color: #fff;
          transform: translateX(5px);
        }

        .pd-footer-link:hover::before {
          transform: translateX(3px);
          color: #fff;
        }

        /* CONTACT */

        .pd-footer-contact-list {
          display: flex;
          flex-direction: column;
          gap: 23px;
        }

        .pd-footer-contact {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          min-width: 0;
          color: #d4e0ef;
          font-size: 15px;
          line-height: 1.8;
          overflow-wrap: anywhere;
        }

        .pd-footer-contact-icon {
          display: grid;
          place-items: center;
          flex: 0 0 45px;
          width: 45px;
          height: 45px;
          border: 1px solid rgba(255, 189, 96, 0.3);
          border-radius: 13px;
          background: rgba(255, 189, 96, 0.1);
          color: var(--gold);
          transition:
            background 0.25s ease,
            transform 0.25s ease;
        }

        .pd-footer-contact:hover .pd-footer-contact-icon {
          transform: translateY(-3px);
          background: rgba(255, 189, 96, 0.2);
        }

        .pd-footer-contact-icon svg {
          width: 21px;
          height: 21px;
        }

        .pd-footer-contact-label {
          display: block;
          margin-bottom: 5px;
          color: #a9bfd8;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.1em;
          line-height: 1.5;
          text-transform: uppercase;
        }

        .pd-footer-contact-value {
          display: block;
          color: #fff;
          font-size: 15px;
          font-weight: 600;
          line-height: 1.8;
          overflow-wrap: anywhere;
          transition: color 0.2s ease;
        }

        .pd-footer-contact:hover .pd-footer-contact-value {
          color: var(--gold);
        }

        /* BOTTOM COPYRIGHT BAR */

        .pd-footer-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          padding: 25px max(6%, calc((100% - 1380px) / 2));
          border-top: 1px solid rgba(255, 255, 255, 0.13);
          background: var(--navy-dark);
        }

        .pd-footer-copyright {
          margin: 0;
          color: #c1d1e5;
          font-size: 14px;
          line-height: 1.8;
        }

        /* DEVELOPER CREDIT */

        .pd-footer-developer {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          flex-wrap: wrap;
          gap: 9px;
          color: #e1eaf5;
          font-size: 15px;
          line-height: 1.8;
        }

        .pd-footer-developer-label {
          color: #d4e0ef;
          font-size: 15px;
          font-weight: 500;
        }

        .pd-footer-developer a {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 11px 17px;
          border: 1px solid rgba(255, 189, 96, 0.55);
          border-radius: 10px;
          background: linear-gradient(
            120deg,
            rgba(243, 107, 8, 0.2),
            rgba(255, 189, 96, 0.1)
          );
          color: #ffbd60;
          font-size: 17px;
          font-weight: 900;
          letter-spacing: 0.035em;
          line-height: 1.5;
          text-decoration: none;
          box-shadow: 0 0 0 rgba(255, 189, 96, 0);
          transition:
            color 0.3s ease,
            background 0.3s ease,
            border-color 0.3s ease,
            box-shadow 0.3s ease,
            transform 0.3s ease;
        }

        .pd-footer-developer a:hover {
          transform: translateY(-3px);
          border-color: #ffbd60;
          background: linear-gradient(120deg, #f36b08, #ff920e);
          color: #fff;
          box-shadow: 0 8px 25px rgba(243, 107, 8, 0.25);
        }

        .pd-footer-developer a span {
          display: inline-block;
          font-size: 21px;
          transition: transform 0.25s ease;
        }

        .pd-footer-developer a:hover span {
          transform: translate(3px, -3px);
        }

        /* TABLET */

        @media (max-width: 1150px) {
          .pd-footer-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 44px 32px;
          }

          .pd-footer-brand {
            grid-column: 1 / -1;
          }

          .pd-footer-description {
            max-width: 580px;
          }

          .pd-footer-cta h2 {
            font-size: 34px;
          }
        }

        /* MOBILE */

        @media (max-width: 700px) {
          .pd-footer-cta {
            align-items: flex-start;
            flex-direction: column;
            gap: 24px;
            padding: 37px 23px;
          }

          .pd-footer-eyebrow {
            font-size: 12px;
          }

          .pd-footer-cta h2 {
            font-size: clamp(27px, 6vw, 34px);
          }

          .pd-footer-cta p {
            font-size: 16px;
          }

          .pd-footer-cta-btn {
            min-height: 54px;
            font-size: 15px;
          }

          .pd-footer-main {
            padding: 48px 23px 39px;
          }

          .pd-footer-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 40px 24px;
          }

          .pd-footer-brand {
            grid-column: 1 / -1;
          }

          .pd-footer-logo {
            width: min(100%, 290px);
            height: 100px;
          }

          .pd-footer-description {
            font-size: 16px;
          }

          .pd-footer-heading {
            margin-bottom: 24px;
            font-size: 22px;
          }

          .pd-footer-links {
            gap: 15px;
          }

          .pd-footer-link {
            font-size: 15px;
          }

          .pd-footer-contact-list {
            gap: 20px;
          }

          .pd-footer-contact {
            gap: 10px;
            font-size: 14px;
          }

          .pd-footer-contact-icon {
            flex-basis: 38px;
            width: 38px;
            height: 38px;
            border-radius: 11px;
          }

          .pd-footer-contact-icon svg {
            width: 19px;
            height: 19px;
          }

          .pd-footer-contact-label {
            font-size: 11px;
          }

          .pd-footer-contact-value {
            font-size: 14px;
          }

          .pd-footer-bottom {
            align-items: flex-start;
            flex-direction: column;
            gap: 17px;
            padding: 24px 23px;
          }

          .pd-footer-copyright {
            font-size: 13px;
          }

          .pd-footer-developer {
            justify-content: flex-start;
            gap: 8px;
            font-size: 14px;
          }

          .pd-footer-developer-label {
            font-size: 14px;
          }

          .pd-footer-developer a {
            padding: 10px 13px;
            font-size: 15px;
          }
        }

        @media (max-width: 420px) {
          .pd-footer-cta {
            padding: 32px 19px;
          }

          .pd-footer-cta h2 {
            font-size: 27px;
          }

          .pd-footer-main {
            padding: 42px 19px 33px;
          }

          .pd-footer-grid {
            gap: 34px 17px;
          }

          .pd-footer-heading {
            font-size: 19px;
          }

          .pd-footer-link {
            gap: 7px;
            font-size: 14px;
          }

          .pd-footer-contact {
            align-items: flex-start;
            gap: 8px;
          }

          .pd-footer-contact-icon {
            flex-basis: 32px;
            width: 32px;
            height: 32px;
          }

          .pd-footer-contact-value {
            font-size: 13px;
          }

          .pd-footer-bottom {
            padding: 22px 19px;
          }

          .pd-footer-developer {
            align-items: flex-start;
            flex-direction: column;
          }

          .pd-footer-developer a {
            font-size: 14px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .pd-footer *,
          .pd-footer *::before,
          .pd-footer *::after {
            animation: none !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <footer className="pd-footer">
        {/* BOOKING BANNER */}
        <section className="pd-footer-cta">
          <div className="pd-footer-cta-content">
            <span className="pd-footer-eyebrow">
              YOUR CELEBRATION, OUR BEATS
            </span>

            <h2>Make Your Celebration Unforgettable</h2>

            <p>
              Bring the vibrant spirit of Punjab to your special occasion.
            </p>
          </div>

          <div className="pd-footer-cta-actions">
            <button
              type="button"
              className="pd-footer-cta-btn"
              onClick={() => navigate("/contact")}
            >
              Book Your Dholwala <span>→</span>
            </button>
          </div>
        </section>

        {/* MAIN FOOTER CONTENT */}
        <div className="pd-footer-main">
          <div className="pd-footer-grid">
            {/* BRAND */}
            <div className="pd-footer-brand">
              <Link
                to="/"
                className="pd-footer-logo"
                aria-label="Punjabi Dholwala home"
              >
                <img
                  src="/logo.png"
                  alt="Punjabi Dholwala logo"
                  loading="lazy"
                />
              </Link>

              <p className="pd-footer-description">
                Bringing authentic Punjabi beats, traditional dhol
                performances and unforgettable energy to weddings, baraats
                and celebrations.
              </p>

              <div className="pd-footer-socials">
                <button
                  type="button"
                  className="pd-footer-social"
                  onClick={openWhatsApp}
                >
                  <WhatsAppIcon />
                  WhatsApp Us
                </button>

                <a
                  className="pd-footer-social"
                  href={`tel:+91${phoneNumber}`}
                >
                  <PhoneIcon />
                  Call Now
                </a>
              </div>
            </div>

            {/* QUICK LINKS */}
            <div className="pd-footer-column">
              <h3 className="pd-footer-heading">Quick Links</h3>

              <ul className="pd-footer-links">
                {quickLinks.map((link) => (
                  <li key={link.path}>
                    <Link className="pd-footer-link" to={link.path}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* SERVICES */}
            <div className="pd-footer-column">
              <h3 className="pd-footer-heading">Our Services</h3>

              <ul className="pd-footer-links">
                {services.map((service) => (
                  <li key={service}>
                    <button
                      type="button"
                      className="pd-footer-link"
                      onClick={() => navigate("/services")}
                    >
                      {service}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* CONTACT INFORMATION */}
            <div className="pd-footer-column">
              <h3 className="pd-footer-heading">Get In Touch</h3>

              <div className="pd-footer-contact-list">
                <a
                  href={`tel:+91${phoneNumber}`}
                  className="pd-footer-contact"
                >
                  <span className="pd-footer-contact-icon">
                    <PhoneIcon />
                  </span>

                  <span>
                    <span className="pd-footer-contact-label">
                      Call For Bookings
                    </span>
                    <span className="pd-footer-contact-value">
                      +91 97678 81122
                    </span>
                  </span>
                </a>

                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pd-footer-contact"
                >
                  <span className="pd-footer-contact-icon">
                    <WhatsAppIcon />
                  </span>

                  <span>
                    <span className="pd-footer-contact-label">
                      WhatsApp
                    </span>
                    <span className="pd-footer-contact-value">
                      +91 97678 81122
                    </span>
                  </span>
                </a>

                <a
                  href={`mailto:${email}`}
                  className="pd-footer-contact"
                >
                  <span className="pd-footer-contact-icon">
                    <MailIcon />
                  </span>

                  <span>
                    <span className="pd-footer-contact-label">
                      Email Us
                    </span>
                    <span className="pd-footer-contact-value">
                      {email}
                    </span>
                  </span>
                </a>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    address
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pd-footer-contact"
                >
                  <span className="pd-footer-contact-icon">
                    <LocationIcon />
                  </span>

                  <span>
                    <span className="pd-footer-contact-label">
                      Our Location
                    </span>
                    <span className="pd-footer-contact-value">
                      {address}
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* COPYRIGHT + DEVELOPER CREDIT */}
        <div className="pd-footer-bottom">
          <p className="pd-footer-copyright">
            © {new Date().getFullYear()} Punjabi Dholwala. All rights reserved.
          </p>

          <div className="pd-footer-developer">
            <span className="pd-footer-developer-label">
              Developed by
            </span>

            <a
              href="https://smyvisiontechnologies.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit SMYVISION TECHNOLOGIES website"
            >
              SMYVISION TECHNOLOGIES <span>↗</span>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

/* INLINE SVG ICONS — NO EXTRA LIBRARIES */

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 3.5H5a2 2 0 0 0-2 2C3.5 13.5 10.5 20.5 18.5 21a2 2 0 0 0 2-2v-2.5l-4.5-2-2 2a14 14 0 0 1-5.5-5.5l2-2-2-4.5Z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.4-4.7a8.5 8.5 0 1 1 16.1-4.1Z" />
      <path d="M8.5 8.3c.3-.7.6-.7 1-.7h.4c.2 0 .4.1.5.5l.7 1.7c.1.3.1.5-.1.7l-.6.8c-.2.2-.2.4 0 .7.5.9 1.3 1.7 2.2 2.2.3.2.5.2.7-.1l.9-1c.2-.2.4-.3.7-.2l1.7.8c.3.1.4.3.4.5 0 .3-.2 1.2-.7 1.6-.5.5-1.2.7-2 .5-1-.2-2.3-.8-3.8-2.1-1.8-1.6-2.9-3.5-3.2-4.5-.3-.9 0-1.6.3-1.9Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}
