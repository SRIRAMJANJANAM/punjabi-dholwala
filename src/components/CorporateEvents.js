
import React, { useEffect } from "react";

const PHONE_NUMBER = "919767881122";

const WHATSAPP_MESSAGE =
  "Hello Punjabi Dhol! I would like to enquire about booking Punjabi Dhol players for a corporate event in Pune.";

const services = [
  {
    icon: "fa-champagne-glasses",
    title: "Corporate Parties and Company Celebrations",
    description:
      "Make company parties and corporate celebrations more energetic with traditional Punjabi Dhol performances.",
  },
  {
    icon: "fa-rocket",
    title: "Corporate Product Launch Events",
    description:
      "Create an exciting atmosphere for product launches, grand openings and new business announcements.",
  },
  {
    icon: "fa-bullhorn",
    title: "Brand Promotions and Marketing Events",
    description:
      "Attract attention at promotional campaigns, brand activations and marketing events with energetic Dhol beats.",
  },
  {
    icon: "fa-award",
    title: "Corporate Annual Day Celebrations",
    description:
      "Add excitement to annual day functions, award ceremonies and company milestone celebrations.",
  },
  {
    icon: "fa-calendar-days",
    title: "Corporate Festival Celebrations",
    description:
      "Celebrate festivals at your workplace with traditional Punjabi music and lively Dhol performances.",
  },
  {
    icon: "fa-store",
    title: "Mall Events and Exhibitions",
    description:
      "Bring energy to mall promotions, exhibitions, public events and shopping centre celebrations.",
  },
  {
    icon: "fa-people-group",
    title: "Employee Engagement and Team Celebrations",
    description:
      "Make employee gatherings, team-building activities and office celebrations more memorable.",
  },
];

const benefits = [
  {
    icon: "fa-drum",
    title: "Traditional Punjabi Beats",
    description:
      "Enjoy energetic and traditional Punjabi Dhol performances for your corporate occasions.",
  },
  {
    icon: "fa-users",
    title: "Professional Performers",
    description:
      "Performances suitable for company celebrations, promotional activities and business events.",
  },
  {
    icon: "fa-calendar-check",
    title: "Flexible Event Arrangements",
    description:
      "Discuss your event requirements, venue and performance schedule with our team.",
  },
  {
    icon: "fa-star",
    title: "Memorable Entertainment",
    description:
      "Create an engaging atmosphere for employees, customers, guests and business partners.",
  },
];

const locations = [
  "Hinjewadi",
  "Baner",
  "Wakad",
  "Kharadi",
  "Viman Nagar",
  "Hadapsar",
  "Magarpatta",
  "Kothrud",
  "Aundh",
  "Pimpri-Chinchwad",
  "Koregaon Park",
  "Pimple Saudagar",
];

const faqs = [
  {
    question: "Do you provide Dhol players for corporate events in Pune?",
    answer:
      "Yes. Punjabi Dholwala provides Dhol performances for corporate parties, annual day celebrations, product launches, brand promotions and other business events in Pune.",
  },
  {
    question: "Can we book Dhol players for a company annual day?",
    answer:
      "Yes. You can enquire about booking Punjabi Dhol players for annual day celebrations, employee gatherings and company functions.",
  },
  {
    question: "Are Dhol performances suitable for product launches?",
    answer:
      "Yes. Punjabi Dhol performances can add an energetic welcome and celebratory atmosphere to product launches and brand events.",
  },
  {
    question: "Do you provide Dhol players for mall promotions and exhibitions?",
    answer:
      "Yes. You can enquire about Dhol performances for mall events, exhibitions, promotional activities and public gatherings.",
  },
  {
    question: "Can we customise the performance for our event?",
    answer:
      "You can discuss your event type, venue, timing and performance requirements with our team before confirming your booking.",
  },
  {
    question: "Do you provide services outside Pune?",
    answer:
      "Please contact us with your event location. Our team can discuss availability and travel arrangements for locations outside Pune.",
  },
  {
    question: "How can I book Punjabi Dhol players?",
    answer:
      "You can call us or contact us through WhatsApp. Share your event date, venue and requirements to discuss the booking.",
  },
  {
    question: "How early should I book for a corporate event?",
    answer:
      "We recommend enquiring as early as possible so that availability and event arrangements can be discussed in advance.",
  },
];

function ContactButtons() {
  return (
    <div className="corporate-contact-buttons">
      <a className="corporate-call-btn" href={`tel:+${PHONE_NUMBER}`}>
        <i className="fa-solid fa-phone" />
        Call Us
      </a>

      <a
        className="corporate-whatsapp-btn"
        href={`https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(
          WHATSAPP_MESSAGE
        )}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <i className="fa-brands fa-whatsapp" />
        WhatsApp Us
      </a>
    </div>
  );
}

function CorporateEvents() {
  useEffect(() => {
    // Load Font Awesome
    if (!document.getElementById("font-awesome-corporate")) {
      const link = document.createElement("link");
      link.id = "font-awesome-corporate";
      link.rel = "stylesheet";
      link.href =
        "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css";
      document.head.appendChild(link);
    }

    // Scroll reveal for sections below the hero
    const elements = document.querySelectorAll(
      ".corporate-page .corporate-reveal"
    );

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) =>
        element.classList.add("corporate-visible")
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("corporate-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px 40px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="corporate-page">
      <style>{`
        .corporate-page {
          --corporate-navy: #082e5d;
          --corporate-orange: #f36b08;
          --corporate-cream: #fffaf1;
          --corporate-text: #536174;
          width: 100%;
          overflow-x: clip;
          color: var(--corporate-text);
          font-family: Georgia, "Times New Roman", serif;
        }

        .corporate-page * {
          box-sizing: border-box;
        }

        .corporate-page a {
          text-decoration: none;
        }

        /* HERO */
        .corporate-hero {
          position: relative;
          z-index: 1;
          width: 100%;
          min-height: 490px;
          display: flex;
          align-items: center;
          padding: 62px 6% 58px;
          background:
            linear-gradient(
              90deg,
              rgba(5, 28, 57, 0.96) 0%,
              rgba(5, 35, 70, 0.88) 55%,
              rgba(5, 35, 70, 0.72) 100%
            ),
            url("/images/dhol-hero-1.jpg") center/cover no-repeat;
          overflow: visible;
        }

        .corporate-hero-content {
          position: relative;
          z-index: 3;
          width: 100%;
          max-width: 850px;
          min-width: 0;
          margin: 0 auto;
          opacity: 1;
          animation: corporateHeroEnter 0.9s ease both;
        }

        @keyframes corporateHeroEnter {
          from {
            opacity: 0;
            transform: translateY(22px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .corporate-eyebrow {
          position: relative;
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          width: fit-content;
          max-width: 100%;
          margin: 0 0 22px;
          padding: 11px 17px;
          border: 1px solid rgba(255, 189, 96, 0.5);
          border-radius: 30px;
          background: rgba(255, 255, 255, 0.12);
          color: #ffbd60;
          font-family: Arial, sans-serif;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 1.5px;
          line-height: 1.5;
          white-space: normal;
          overflow-wrap: anywhere;
          visibility: visible;
          opacity: 1;
          animation: corporateEyebrow 1s ease both;
        }

        .corporate-eyebrow i {
          font-size: 17px;
          animation: corporateDrum 2s ease-in-out infinite;
        }

        @keyframes corporateEyebrow {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes corporateDrum {
          0%, 100% {
            transform: rotate(0deg);
          }
          25% {
            transform: rotate(-10deg);
          }
          75% {
            transform: rotate(10deg);
          }
        }

        .corporate-hero h1 {
          margin: 0 0 20px;
          color: #ffffff;
          font-size: clamp(34px, 5vw, 52px);
          line-height: 1.18;
          font-weight: 700;
          overflow-wrap: break-word;
        }

        .corporate-hero h1 span {
          color: #ff9a3c;
        }

        .corporate-hero p {
          max-width: 750px;
          margin: 0 0 26px;
          color: #f5f5f5;
          font-size: 16px;
          line-height: 1.9;
        }

        .corporate-contact-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 20px;
        }

        .corporate-contact-buttons a {
          min-width: 175px;
          min-height: 50px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 13px 24px;
          border-radius: 9px;
          color: #ffffff;
          font-family: Arial, sans-serif;
          font-size: 14px;
          font-weight: 700;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .corporate-contact-buttons a:hover {
          transform: translateY(-4px);
          box-shadow: 0 9px 22px rgba(0, 0, 0, 0.2);
        }

        .corporate-call-btn {
          background: var(--corporate-orange);
        }

        .corporate-whatsapp-btn {
          background: #20b96b;
        }

        /* COMMON SECTIONS */
        .corporate-section {
          padding: 42px 6%;
        }

        .corporate-section-inner {
          width: 100%;
          max-width: 1160px;
          margin: 0 auto;
        }

        .corporate-section-heading {
          margin-bottom: 25px;
          text-align: center;
        }

        .corporate-section-heading .corporate-label {
          display: block;
          margin-bottom: 10px;
          color: #d9600b;
          font-family: Arial, sans-serif;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .corporate-section-heading h2 {
          margin: 0;
          color: var(--corporate-navy);
          font-size: clamp(27px, 3.5vw, 36px);
          line-height: 1.25;
        }

        .corporate-intro {
          background: #ffffff;
          text-align: center;
        }

        .corporate-intro p {
          max-width: 850px;
          margin: 0 auto 13px;
          font-size: 15px;
          line-height: 1.9;
        }

        .corporate-services-section {
          background: var(--corporate-cream);
        }

        .corporate-service-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .corporate-service-card {
          padding: 26px 20px;
          border: 1px solid #f1e7d8;
          border-radius: 14px;
          background: #ffffff;
          text-align: center;
          box-shadow: 0 5px 18px rgba(8, 46, 93, 0.05);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .corporate-service-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 13px 28px rgba(8, 46, 93, 0.12);
        }

        .corporate-service-icon {
          width: 62px;
          height: 62px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 16px;
          border-radius: 50%;
          background: #fff0df;
          color: var(--corporate-orange);
          font-size: 25px;
          animation: corporateIconFloat 3s ease-in-out infinite;
        }

        .corporate-service-card:nth-child(even) .corporate-service-icon {
          animation-delay: 0.5s;
        }

        @keyframes corporateIconFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-5px);
          }
        }

        .corporate-service-card h3 {
          margin: 0 0 10px;
          color: var(--corporate-navy);
          font-size: 19px;
          line-height: 1.4;
        }

        .corporate-service-card p {
          margin: 0;
          font-size: 14px;
          line-height: 1.75;
        }

        .corporate-benefits {
          background: #ffffff;
        }

        .corporate-benefit-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
        }

        .corporate-benefit-card {
          padding: 23px 17px;
          border-radius: 12px;
          background: #f8fafc;
          text-align: center;
          transition: transform 0.3s ease;
        }

        .corporate-benefit-card:hover {
          transform: translateY(-5px);
        }

        .corporate-benefit-card i {
          display: block;
          margin-bottom: 13px;
          color: var(--corporate-orange);
          font-size: 29px;
        }

        .corporate-benefit-card h3 {
          margin: 0 0 9px;
          color: var(--corporate-navy);
          font-size: 17px;
        }

        .corporate-benefit-card p {
          margin: 0;
          font-size: 13px;
          line-height: 1.7;
        }

        .corporate-locations {
          background: var(--corporate-cream);
        }

        .corporate-location-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 12px;
        }

        .corporate-location-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 13px 15px;
          border: 1px solid #f0e5d5;
          border-radius: 9px;
          background: #ffffff;
          color: var(--corporate-navy);
          font-family: Arial, sans-serif;
          font-size: 14px;
          font-weight: 600;
        }

        .corporate-location-item i {
          color: var(--corporate-orange);
        }

        /* CTA */
        .corporate-cta {
          position: relative;
          padding: 55px 6%;
          background:
            linear-gradient(rgba(5, 30, 60, 0.9), rgba(5, 30, 60, 0.92)),
            url("/images/dhol-hero-2.jpg") center/cover no-repeat;
          text-align: center;
        }

        .corporate-cta-inner {
          max-width: 800px;
          margin: 0 auto;
        }

        .corporate-cta h2 {
          margin: 0 0 14px;
          color: #ffffff;
          font-size: clamp(27px, 4vw, 36px);
          line-height: 1.3;
        }

        .corporate-cta p {
          margin: 0 auto 20px;
          color: #f2f2f2;
          font-size: 15px;
          line-height: 1.8;
        }

        .corporate-cta .corporate-contact-buttons {
          justify-content: center;
        }

        /* FAQ */
        .corporate-faq {
          background: #ffffff;
        }

        .corporate-faq-list {
          max-width: 900px;
          margin: 0 auto;
        }

        .corporate-faq-item {
          margin-bottom: 12px;
          padding: 17px 19px;
          border: 1px solid #eee6da;
          border-radius: 10px;
          background: #fffdf9;
        }

        .corporate-faq-item h3 {
          margin: 0 0 8px;
          color: var(--corporate-navy);
          font-size: 17px;
          line-height: 1.5;
        }

        .corporate-faq-item p {
          margin: 0;
          font-size: 14px;
          line-height: 1.75;
        }

        /* REVEAL ANIMATION - NOT USED ON HERO */
        .corporate-reveal {
          opacity: 0;
          transform: translateY(22px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }

        .corporate-reveal.corporate-visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* TABLET */
        @media (max-width: 900px) {
          .corporate-service-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .corporate-benefit-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .corporate-location-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        /* MOBILE */
        @media (max-width: 600px) {
          .corporate-hero {
            min-height: auto;
            display: block;
            padding: 38px 18px 42px;
            background-position: center;
          }

          .corporate-hero-content {
            width: 100%;
            max-width: 100%;
            margin: 0 auto;
            padding-top: 8px;
            text-align: left;
            opacity: 1;
            visibility: visible;
          }

          .corporate-eyebrow {
            display: flex;
            width: fit-content;
            max-width: 100%;
            margin: 0 auto 22px;
            padding: 9px 14px;
            justify-content: center;
            text-align: center;
            font-size: 12px;
            letter-spacing: 1px;
            line-height: 5.5;
            visibility: visible;
            opacity: 1;
          }

          .corporate-hero h1 {
            margin-bottom: 17px;
            font-size: clamp(31px, 8vw, 39px);
            line-height: 1.22;
            text-align: left;
          }

          .corporate-hero p {
            margin-bottom: 20px;
            font-size: 14px;
            line-height: 1.8;
            text-align: left;
          }

          .corporate-contact-buttons {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
            margin-top: 18px;
          }

          .corporate-contact-buttons a {
            min-width: 0;
            min-height: 49px;
            padding: 12px 8px;
            gap: 7px;
            font-size: 13px;
          }

          .corporate-section {
            padding: 30px 18px;
          }

          .corporate-section-heading {
            margin-bottom: 20px;
          }

          .corporate-section-heading h2 {
            font-size: 27px;
          }

          .corporate-intro p {
            font-size: 14px;
            line-height: 1.8;
          }

          .corporate-service-grid {
            grid-template-columns: 1fr;
            gap: 14px;
          }

          .corporate-service-card {
            padding: 23px 18px;
          }

          .corporate-benefit-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
          }

          .corporate-benefit-card {
            padding: 19px 12px;
          }

          .corporate-location-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 9px;
          }

          .corporate-location-item {
            padding: 11px 9px;
            font-size: 12px;
          }

          .corporate-cta {
            padding: 38px 18px;
          }

          .corporate-faq-item {
            padding: 15px;
          }

          .corporate-faq-item h3 {
            font-size: 15px;
          }

          .corporate-faq-item p {
            font-size: 13px;
          }
        }

        @media (max-width: 360px) {
          .corporate-hero {
            padding-left: 14px;
            padding-right: 14px;
          }

          .corporate-hero h1 {
            font-size: 29px;
          }

          .corporate-contact-buttons a {
            font-size: 12px;
          }

          .corporate-benefit-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .corporate-page *,
          .corporate-page *::before,
          .corporate-page *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
            scroll-behavior: auto !important;
          }

          .corporate-reveal {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>

      {/* HERO - kept outside scroll reveal so it is visible immediately */}
      <section className="corporate-hero">
        <div className="corporate-hero-content">
          <div className="corporate-eyebrow">
            <i className="fa-solid fa-drum" />
            <span>PUNJABI DHOLWALA</span>
          </div>

          <h1>
            Dhol Players for <span>Corporate Events</span> in Pune
          </h1>

          <p>
            Are you looking for professional Dhol Players for Corporate
            Events in Pune to make your business celebrations more exciting
            and memorable? Punjabi Dholwala brings the energetic beats of
            traditional Punjabi music to corporate functions, company
            celebrations, product launches, brand promotions, exhibitions
            and business events.
          </p>

          <ContactButtons />
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="corporate-section corporate-intro">
        <div className="corporate-section-inner corporate-reveal">
          <div className="corporate-section-heading">
            <span className="corporate-label">Corporate Entertainment</span>
            <h2>Make Your Corporate Event More Memorable</h2>
          </div>

          <p>
            Our Punjabi Dhol performances add a unique combination of
            traditional music, entertainment and festive energy to corporate
            occasions. Whether you are organising a company annual
            celebration, employee engagement programme, corporate party or
            promotional event, Punjabi Dhol can create an exciting atmosphere
            for your employees, customers and guests.
          </p>

          <p>
            Make your next corporate event more engaging with traditional
            Punjabi Dhol performances in Pune.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="corporate-section corporate-services-section">
        <div className="corporate-section-inner">
          <div className="corporate-section-heading corporate-reveal">
            <span className="corporate-label">Our Corporate Services</span>
            <h2>Corporate Events We Cover in Pune</h2>
          </div>

          <div className="corporate-service-grid">
            {services.map((service, index) => (
              <article
                className="corporate-service-card corporate-reveal"
                key={service.title}
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                <div className="corporate-service-icon">
                  <i className={`fa-solid ${service.icon}`} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="corporate-section corporate-benefits">
        <div className="corporate-section-inner">
          <div className="corporate-section-heading corporate-reveal">
            <span className="corporate-label">Why Choose Us</span>
            <h2>Why Choose Punjabi Dholwala?</h2>
          </div>

          <div className="corporate-benefit-grid">
            {benefits.map((benefit, index) => (
              <article
                className="corporate-benefit-card corporate-reveal"
                key={benefit.title}
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <i className={`fa-solid ${benefit.icon}`} />
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATIONS */}
      <section className="corporate-section corporate-locations">
        <div className="corporate-section-inner">
          <div className="corporate-section-heading corporate-reveal">
            <span className="corporate-label">Service Areas</span>
            <h2>Corporate Dhol Players Across Pune</h2>
          </div>

          <div className="corporate-location-grid corporate-reveal">
            {locations.map((location) => (
              <div className="corporate-location-item" key={location}>
                <i className="fa-solid fa-location-dot" />
                <span>{location}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOOKING CTA */}
      <section className="corporate-cta">
        <div className="corporate-cta-inner corporate-reveal">
          <h2>Book Punjabi Dhol Players for Your Corporate Event</h2>
          <p>
            Planning a corporate party, product launch, annual day or brand
            promotion in Pune? Contact Punjabi Dholwala to discuss your event
            requirements and booking availability.
          </p>
          <ContactButtons />
        </div>
      </section>

      {/* FAQ */}
      <section className="corporate-section corporate-faq">
        <div className="corporate-section-inner">
          <div className="corporate-section-heading corporate-reveal">
            <span className="corporate-label">Frequently Asked Questions</span>
            <h2>Corporate Dhol Booking FAQs</h2>
          </div>

          <div className="corporate-faq-list">
            {faqs.map((faq, index) => (
              <article
                className="corporate-faq-item corporate-reveal"
                key={faq.question}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <h3>
                  {index + 1}. {faq.question}
                </h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default CorporateEvents;
