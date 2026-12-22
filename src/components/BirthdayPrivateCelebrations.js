
import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";

const PHONE_NUMBER = "919767881122";

const WHATSAPP_MESSAGE =
  "Hello Punjabi Dhol! I would like to enquire about booking Punjabi Dhol players for a birthday party or private celebration in Pune.";

const services = [
  {
    icon: "fa-cake-candles",
    title: "Birthday Parties",
    description:
      "A birthday is a special occasion that deserves an exciting celebration. Make your birthday party more memorable with traditional Punjabi Dhol music and energetic performances.",
    details: [
      "Birthday party welcome entries",
      "Surprise birthday celebrations",
      "Grand birthday cake-cutting entries",
      "Family birthday gatherings",
      "Kids' birthday parties",
      "Milestone birthday celebrations",
      "Outdoor and indoor birthday events, subject to venue suitability",
    ],
  },
  {
    icon: "fa-heart",
    title: "Anniversary Celebrations",
    description:
      "Celebrate your special relationship with traditional Punjabi Dhol performances. Whether it is your first wedding anniversary, 10th anniversary, 25th anniversary or 50th anniversary, dhol music can make the celebration more joyful.",
    details: [
      "Couple entries",
      "Surprise celebrations",
      "Cake-cutting ceremonies",
      "Family anniversary gatherings",
    ],
  },
  {
    icon: "fa-house",
    title: "Private Parties and House Parties",
    description:
      "Planning a private party at home, a farmhouse, a banquet hall or a party venue? Add something different to your celebration with energetic Punjabi Dhol performances.",
    details: [
      "House parties",
      "Family get-togethers",
      "Friends' reunions",
      "Bachelor and bachelorette parties",
      "Retirement celebrations",
      "Personal milestone celebrations",
      "Special family occasions",
    ],
  },
  {
    icon: "fa-gift",
    title: "Surprise Celebrations",
    description:
      "Planning a surprise celebration for your partner, parents, friends or family members? Make the moment even more exciting with a traditional Punjabi Dhol welcome.",
    details: [
      "Special surprise entries",
      "Birthday celebrations",
      "Anniversary surprises",
      "Family gatherings",
    ],
  },
  {
    icon: "fa-people-group",
    title: "Family Functions and Special Occasions",
    description:
      "Make your family celebrations more entertaining with Punjabi Dhol music. Whether you are organising a small family function or a large private gathering, traditional dhol beats can add excitement to your event.",
    details: [
      "Engagement celebrations",
      "Family reunions",
      "Baby celebrations",
      "Housewarming functions",
      "Retirement parties",
      "Wedding anniversary functions",
      "Private festive gatherings",
    ],
  },
];

const locations = [
  "Baner",
  "Hinjewadi",
  "Wakad",
  "Kothrud",
  "Aundh",
  "Viman Nagar",
  "Kharadi",
  "Hadapsar",
  "Magarpatta",
  "Koregaon Park",
  "Pimple Saudagar",
  "Pimpri-Chinchwad",
];

const faqs = [
  {
    question:
      "Can I hire Punjabi Dhol players for birthday parties in Pune?",
    answer:
      "Yes, you can enquire about Punjabi Dhol performances for birthday parties, milestone birthdays, surprise celebrations and family birthday functions in Pune. Availability depends on your event date and location.",
  },
  {
    question: "Do you provide dhol players for surprise birthday celebrations?",
    answer:
      "You can enquire about Punjabi Dhol performances for surprise birthday entries, cake-cutting celebrations and special birthday moments. Share your event plan while making the booking enquiry.",
  },
  {
    question:
      "Can I book dhol players for wedding anniversary celebrations in Pune?",
    answer:
      "Yes, Punjabi Dhol performances are a great entertainment option for wedding anniversaries, couple entries, surprise celebrations and family anniversary parties.",
  },
  {
    question: "Do you provide dhol players for private parties and house parties?",
    answer:
      "You can enquire about dhol performances for private parties, house parties, family get-togethers, friends' reunions and special occasions, subject to venue suitability.",
  },
  {
    question: "Can I book Punjabi Dhol players for kids' birthday parties?",
    answer:
      "You can enquire about Punjabi Dhol performances for kids' birthday celebrations and family birthday gatherings. The performance arrangement can be discussed based on the venue and event requirements.",
  },
  {
    question:
      "How much does it cost to hire dhol players for birthday parties in Pune?",
    answer:
      "The cost depends on the number of dhol players, event location, performance duration, travel arrangements and type of celebration. Contact us for a customised quotation.",
  },
  {
    question:
      "Do you provide birthday party dhol services in Baner, Wakad and Hinjewadi?",
    answer:
      "You can enquire about Punjabi Dhol performances in Baner, Wakad, Hinjewadi and other areas of Pune. Availability depends on your event date and location.",
  },
  {
    question:
      "How can I book Punjabi Dhol players for a private celebration in Pune?",
    answer:
      "Contact Punjabi Dholwala through the website or WhatsApp. Share your event date, venue, location, type of celebration, performance duration and number of dhol players required to enquire about booking availability.",
  },
];

function ContactButtons() {
  return (
    <div className="birthday-contact-buttons">
      <a
        className="birthday-btn birthday-btn-call"
        href={`tel:+${PHONE_NUMBER}`}
      >
        <i className="fa-solid fa-phone" />
        Call Us
      </a>

      <a
        className="birthday-btn birthday-btn-whatsapp"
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

function BirthdayPrivateCelebrations() {
  useEffect(() => {
    // Load Font Awesome
    if (!document.getElementById("font-awesome-birthday")) {
      const link = document.createElement("link");
      link.id = "font-awesome-birthday";
      link.rel = "stylesheet";
      link.href =
        "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css";

      document.head.appendChild(link);
    }

    // Scroll reveal only for sections below the hero
    const elements = document.querySelectorAll(
      ".birthday-page .birthday-reveal"
    );

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) =>
        element.classList.add("birthday-visible")
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("birthday-visible");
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
    <main className="birthday-page">
      <Helmet>
        <title>
          Dhol Players for Birthday Parties &amp; Private Celebrations in Pune
        </title>

        <meta
          name="description"
          content="Are you looking for professional Dhol Players for Birthday Parties and Private Celebrations in Pune? Punjabi Dholwala brings exciting Punjabi Dhol beats and traditional music to birthday parties, anniversary celebrations, family functions, house parties and special occasions."
        />

        <link
          rel="canonical"
          href="https://www.punjabidholwala.com/dhol-players-for-birthday-private-celebrations-pune"
        />
      </Helmet>

      <style>{`
        .birthday-page {
          --birthday-navy: #082e5d;
          --birthday-orange: #f36b08;
          --birthday-cream: #fffaf1;
          --birthday-text: #263449;
          --birthday-muted: #64748b;
          background: #fff;
          color: var(--birthday-text);
          overflow-x: clip;
          font-family: inherit;
          width: 100%;
        }

        .birthday-page * {
          box-sizing: border-box;
        }

        .birthday-container {
          width: min(1160px, 91%);
          margin: 0 auto;
          min-width: 0;
        }

        /* HERO SECTION */

        .birthday-hero {
          position: relative;
          z-index: 1;
          width: 100%;
          min-height: 440px;
          display: flex;
          align-items: center;
          padding: 75px 0;
          background:
            linear-gradient(
              90deg,
              rgba(4, 25, 53, .94),
              rgba(8, 46, 93, .76),
              rgba(8, 46, 93, .34)
            ),
            url("/images/dhol-hero-2.jpg") center/cover no-repeat;
        }

        .birthday-hero-content {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 770px;
          color: #fff;
          opacity: 1;
          visibility: visible;
          animation: birthdayHeroEnter .85s ease both;
        }

        @keyframes birthdayHeroEnter {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .birthday-eyebrow {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 9px;
          width: fit-content;
          max-width: 100%;
          color: #ffbd60;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 2px;
          line-height: 1.5;
          text-transform: uppercase;
          margin: 0 0 14px;
          overflow-wrap: anywhere;
        }

        .birthday-hero .birthday-eyebrow {
          padding: 10px 16px;
          border: 1px solid rgba(255, 189, 96, .48);
          border-radius: 30px;
          background: rgba(255, 255, 255, .12);
          animation: birthdayEyebrowEnter 1s ease both;
        }

        .birthday-hero .birthday-eyebrow i {
          font-size: 17px;
          animation: birthdayDrum 2s ease-in-out infinite;
        }

        @keyframes birthdayEyebrowEnter {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes birthdayDrum {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-10deg); }
          75% { transform: rotate(10deg); }
        }

        .birthday-hero h1 {
          color: #fff;
          font-size: clamp(32px, 5vw, 53px);
          line-height: 1.14;
          font-weight: 800;
          margin: 0 0 17px;
          overflow-wrap: break-word;
        }

        .birthday-hero h1 span {
          color: #ff9b38;
        }

        .birthday-hero p {
          color: rgba(255,255,255,.91);
          font-size: 16px;
          line-height: 1.8;
          margin: 0 0 14px;
        }

        /* CONTACT BUTTONS */

        .birthday-contact-buttons {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 12px;
          margin-top: 23px;
        }

        .birthday-btn {
          min-height: 47px;
          padding: 12px 22px;
          border-radius: 7px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          font-size: 14px;
          font-weight: 750;
          text-decoration: none;
          transition: .25s ease;
        }

        .birthday-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(0,0,0,.18);
        }

        .birthday-btn-call {
          background: var(--birthday-orange);
          color: #fff;
        }

        .birthday-btn-whatsapp {
          background: #20b965;
          color: #fff;
        }

        /* COMMON SECTIONS */

        .birthday-section {
          padding: 42px 0;
        }

        .birthday-section.birthday-cream {
          background: var(--birthday-cream);
        }

        .birthday-section-heading {
          max-width: 800px;
          margin: 0 auto 26px;
          text-align: center;
        }

        .birthday-section-heading .birthday-eyebrow {
          color: var(--birthday-orange);
          margin: 0 auto 9px;
          justify-content: center;
        }

        .birthday-section-heading h2 {
          color: var(--birthday-navy);
          font-size: clamp(25px, 3.5vw, 35px);
          line-height: 1.25;
          font-weight: 800;
          margin: 0 0 12px;
        }

        .birthday-section-heading p {
          color: var(--birthday-muted);
          font-size: 15px;
          line-height: 1.75;
          margin: 0;
        }

        .birthday-copy {
          max-width: 930px;
          margin: 0 auto;
          text-align: center;
        }

        .birthday-copy p {
          color: var(--birthday-muted);
          font-size: 15px;
          line-height: 1.85;
          margin: 0 0 12px;
        }

        .birthday-copy p:last-child {
          margin-bottom: 0;
        }

        /* SERVICE CARDS */

        .birthday-service-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px;
        }

        .birthday-service-card {
          background: #fff;
          border: 1px solid #edf0f4;
          border-radius: 12px;
          padding: 23px;
          box-shadow: 0 5px 20px rgba(8, 46, 93, .055);
          transition:
            transform .3s ease,
            box-shadow .3s ease,
            border-color .3s ease;
        }

        .birthday-service-card:hover {
          transform: translateY(-6px);
          border-color: #f5b77f;
          box-shadow: 0 13px 28px rgba(8, 46, 93, .11);
        }

        .birthday-service-icon {
          width: 49px;
          height: 49px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 11px;
          color: var(--birthday-orange);
          background: #fff0e3;
          font-size: 21px;
          margin-bottom: 14px;
          transition: .3s ease;
        }

        .birthday-service-card:hover .birthday-service-icon {
          background: var(--birthday-orange);
          color: #fff;
          transform: rotate(-7deg) scale(1.06);
        }

        .birthday-service-card h3 {
          color: var(--birthday-navy);
          font-size: 19px;
          line-height: 1.4;
          font-weight: 800;
          margin: 0 0 10px;
        }

        .birthday-service-card p {
          color: var(--birthday-muted);
          font-size: 14px;
          line-height: 1.75;
          margin: 0 0 14px;
        }

        .birthday-detail-list {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 9px 14px;
          padding: 0;
          margin: 0;
          list-style: none;
        }

        .birthday-detail-list li {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          color: var(--birthday-text);
          font-size: 13px;
          line-height: 1.55;
        }

        .birthday-detail-list li i {
          color: var(--birthday-orange);
          margin-top: 3px;
          font-size: 12px;
        }

        .birthday-service-note {
          color: var(--birthday-muted);
          font-size: 13px;
          line-height: 1.7;
          margin-top: 12px !important;
        }

        /* BENEFITS */

        .birthday-benefits {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px 22px;
          max-width: 900px;
          margin: 25px auto 0;
        }

        .birthday-benefit {
          display: flex;
          align-items: flex-start;
          gap: 11px;
          padding: 13px 15px;
          background: #fff;
          border: 1px solid #f0e8dc;
          border-radius: 9px;
          color: var(--birthday-text);
          font-size: 14px;
          line-height: 1.6;
          transition: transform .25s ease;
        }

        .birthday-benefit:hover {
          transform: translateX(4px);
        }

        .birthday-benefit i {
          color: var(--birthday-orange);
          margin-top: 3px;
          font-size: 16px;
        }

        /* LOCATIONS */

        .birthday-location-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 12px;
          margin-top: 24px;
        }

        .birthday-location {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 13px 12px;
          background: #fff;
          border: 1px solid #edf0f4;
          border-radius: 8px;
          color: var(--birthday-navy);
          font-size: 14px;
          font-weight: 700;
          transition: .25s ease;
        }

        .birthday-location:hover {
          border-color: var(--birthday-orange);
          transform: translateY(-3px);
        }

        .birthday-location i {
          color: var(--birthday-orange);
          flex-shrink: 0;
        }

        /* FAQ */

        .birthday-faq-list {
          max-width: 900px;
          margin: 0 auto;
          display: grid;
          gap: 11px;
        }

        .birthday-faq {
          background: #fff;
          border: 1px solid #e9edf2;
          border-radius: 9px;
          padding: 17px 19px;
          transition: border-color .25s ease, box-shadow .25s ease;
        }

        .birthday-faq:hover {
          border-color: #f4b47b;
          box-shadow: 0 5px 16px rgba(8,46,93,.06);
        }

        .birthday-faq h3 {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          color: var(--birthday-navy);
          font-size: 15px;
          line-height: 1.5;
          font-weight: 800;
          margin: 0 0 7px;
        }

        .birthday-faq h3 i {
          color: var(--birthday-orange);
          margin-top: 3px;
          flex-shrink: 0;
        }

        .birthday-faq p {
          color: var(--birthday-muted);
          font-size: 14px;
          line-height: 1.75;
          margin: 0 0 0 25px;
        }

        /* FINAL CTA */

        .birthday-cta {
          background:
            linear-gradient(
              110deg,
              rgba(5, 29, 60, .97),
              rgba(8, 46, 93, .93)
            ),
            url("/images/dhol-hero-1.jpg") center/cover no-repeat;
          padding: 48px 0;
          text-align: center;
        }

        .birthday-cta-content {
          max-width: 830px;
          margin: 0 auto;
        }

        .birthday-cta h2 {
          color: #fff;
          font-size: clamp(25px, 3.5vw, 35px);
          line-height: 1.25;
          font-weight: 800;
          margin: 0 0 13px;
        }

        .birthday-cta p {
          color: rgba(255,255,255,.89);
          font-size: 15px;
          line-height: 1.8;
          margin: 0 0 12px;
        }

        .birthday-cta .birthday-contact-buttons {
          justify-content: center;
        }

        .birthday-tagline {
          color: #ffbd60 !important;
          font-weight: 750;
          margin-top: 18px !important;
        }

        /* SCROLL REVEAL - SECTIONS ONLY */

        .birthday-reveal {
          opacity: 0;
          transform: translateY(22px);
          transition: opacity .65s ease, transform .65s ease;
        }

        .birthday-reveal.birthday-visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* TABLET */

        @media (max-width: 900px) {
          .birthday-location-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        /* MOBILE */

        @media (max-width: 650px) {
          .birthday-hero {
            min-height: auto;
            display: block;
            padding: 100px 0 42px;
            background-position: 58% center;
          }

          .birthday-hero-content {
            width: 100%;
            max-width: 100%;
            opacity: 1;
            visibility: visible;
            text-align: left;
          }

          .birthday-hero .birthday-eyebrow {
            display: flex;
            width: fit-content;
            max-width: 100%;
            margin: 0 0 21px;
            padding: 9px 14px;
            font-size: 12px;
            letter-spacing: 1.2px;
            line-height: 1.5;
            visibility: visible;
            opacity: 1;
          }

          .birthday-hero h1 {
            font-size: clamp(30px, 8vw, 39px);
            line-height: 1.2;
            margin-bottom: 16px;
          }

          .birthday-hero p {
            font-size: 14px;
            line-height: 1.8;
            margin-bottom: 13px;
          }

          .birthday-contact-buttons {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px;
            margin-top: 19px;
          }

          .birthday-btn {
            width: 100%;
            min-width: 0;
            min-height: 48px;
            padding: 11px 8px;
            font-size: 13px;
            gap: 7px;
          }

          .birthday-section {
            padding: 32px 0;
          }

          .birthday-section-heading {
            margin-bottom: 21px;
          }

          .birthday-section-heading h2 {
            font-size: 27px;
          }

          .birthday-section-heading p,
          .birthday-copy p {
            font-size: 14px;
            line-height: 1.8;
          }

          .birthday-service-grid {
            grid-template-columns: 1fr;
            gap: 13px;
          }

          .birthday-service-card {
            padding: 19px;
          }

          .birthday-detail-list {
            grid-template-columns: 1fr;
            gap: 8px;
          }

          .birthday-benefits {
            grid-template-columns: 1fr;
            gap: 10px;
          }

          .birthday-location-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 9px;
          }

          .birthday-location {
            padding: 11px 9px;
            font-size: 12px;
            line-height: 1.4;
          }

          .birthday-faq {
            padding: 14px;
          }

          .birthday-faq h3 {
            font-size: 14px;
          }

          .birthday-faq p {
            font-size: 13px;
            margin-left: 0;
          }

          .birthday-cta {
            padding: 38px 0;
          }

          .birthday-cta h2 {
            font-size: 27px;
          }

          .birthday-cta p {
            font-size: 14px;
          }
        }

        @media (max-width: 360px) {
          .birthday-hero h1 {
            font-size: 29px;
          }

          .birthday-container {
            width: 92%;
          }

          .birthday-btn {
            font-size: 12px;
          }

          .birthday-location {
            font-size: 11px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .birthday-page *,
          .birthday-page *::before,
          .birthday-page *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
            scroll-behavior: auto !important;
          }

          .birthday-reveal {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>

      {/* HERO - NOT HIDDEN BY SCROLL REVEAL */}
      <section className="birthday-hero">
        <div className="birthday-container">
          <div className="birthday-hero-content">
            <div className="birthday-eyebrow">
              <i className="fa-solid fa-drum" />
              <span>Punjabi Dholwala</span>
            </div>

            <h1>
              Dhol Players for{" "}
              <span>Birthday Parties & Private Celebrations</span> in Pune
            </h1>

            <p>
              Are you looking for professional Dhol Players for Birthday
              Parties and Private Celebrations in Pune? Punjabi Dholwala
              brings exciting Punjabi Dhol beats and traditional music to
              birthday parties, anniversary celebrations, family functions,
              house parties and special occasions.
            </p>

            <p>
              Make your celebrations more energetic and memorable with the
              powerful beats of Punjabi Dhol. Whether you are planning a grand
              birthday party, a surprise celebration for your loved ones or a
              private family gathering, our dhol performances can add a
              festive atmosphere and encourage everyone to dance and enjoy
              the occasion.
            </p>

            <p>
              If you want something unique for your next celebration, enquire
              about booking Punjabi Dhol players in Pune.
            </p>

            <ContactButtons />
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="birthday-section">
        <div className="birthday-container">
          <div className="birthday-section-heading birthday-reveal">
            <div className="birthday-eyebrow">
              Celebrate with Punjabi Beats
            </div>
            <h2>Make Every Special Occasion More Memorable</h2>
          </div>

          <div className="birthday-copy birthday-reveal">
            <p>
              From birthday parties and anniversary celebrations to private
              gatherings and family functions, Punjabi Dhol performances can
              bring an exciting atmosphere to your special occasions.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="birthday-section birthday-cream">
        <div className="birthday-container">
          <div className="birthday-section-heading birthday-reveal">
            <div className="birthday-eyebrow">
              Our Celebration Services
            </div>
            <h2>Punjabi Dhol Players for Birthday Parties in Pune</h2>
            <p>
              Explore our Punjabi Dhol performance options for birthdays,
              anniversaries, private parties and family celebrations.
            </p>
          </div>

          <div className="birthday-service-grid">
            {services.map((service, index) => (
              <article
                className="birthday-service-card birthday-reveal"
                key={service.title}
                style={{ transitionDelay: `${(index % 2) * 90}ms` }}
              >
                <div className="birthday-service-icon">
                  <i className={`fa-solid ${service.icon}`} />
                </div>

                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <ul className="birthday-detail-list">
                  {service.details.map((detail) => (
                    <li key={detail}>
                      <i className="fa-solid fa-check" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                {index === 3 && (
                  <p className="birthday-service-note">
                    Dhol performances can be arranged depending on venue and
                    booking availability. Give your loved ones a celebration
                    they will remember.
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="birthday-section">
        <div className="birthday-container">
          <div className="birthday-section-heading birthday-reveal">
            <div className="birthday-eyebrow">Why Punjabi Dholwala</div>
            <h2>
              Why Choose Punjabi Dholwala for Birthday & Private Events in
              Pune?
            </h2>
            <p>
              Choosing the right entertainment can make a big difference to
              your celebration. Punjabi Dholwala aims to bring traditional
              Punjabi music and energetic entertainment to your special
              occasions.
            </p>
          </div>

          <div className="birthday-benefits">
            {[
              "Traditional Punjabi Dhol beats.",
              "Energetic performances for birthday parties.",
              "Suitable for private parties and family functions.",
              "Entertainment for anniversary celebrations.",
              "Flexible booking arrangements based on event requirements.",
              "Assistance with performance planning and booking.",
            ].map((benefit, index) => (
              <div className="birthday-benefit birthday-reveal" key={index}>
                <i className="fa-solid fa-circle-check" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATIONS */}
      <section className="birthday-section birthday-cream">
        <div className="birthday-container">
          <div className="birthday-section-heading birthday-reveal">
            <div className="birthday-eyebrow">Our Service Areas</div>
            <h2>Dhol Players Available Across Pune</h2>
            <p>
              Looking for birthday party dhol players near your location? You
              can enquire about Punjabi Dhol performances across Pune and
              nearby areas, subject to availability and travel arrangements.
            </p>
          </div>

          <div className="birthday-copy birthday-reveal">
            <p>Our target service locations include:</p>
          </div>

          <div className="birthday-location-grid">
            {locations.map((location) => (
              <div
                className="birthday-location birthday-reveal"
                key={location}
              >
                <i className="fa-solid fa-location-dot" />
                <span>Birthday Dhol Players in {location}</span>
              </div>
            ))}
          </div>

          <div
            className="birthday-copy birthday-reveal"
            style={{ marginTop: 22 }}
          >
            <p>
              Contact us to confirm availability and travel arrangements for
              your celebration.
            </p>
          </div>
        </div>
      </section>

      {/* BOOKING CTA */}
      <section className="birthday-cta">
        <div className="birthday-container">
          <div className="birthday-cta-content birthday-reveal">
            <div className="birthday-eyebrow">Book Your Celebration</div>

            <h2>
              Book Dhol Players for Birthday Parties & Private Celebrations
              in Pune
            </h2>

            <p>
              Make your birthday party, anniversary or private celebration
              more exciting with traditional Punjabi Dhol performances.
            </p>

            <p>
              Whether you are planning a surprise birthday party, a grand
              anniversary celebration, a house party or a family function,
              Punjabi Dholwala is ready to discuss your entertainment
              requirements.
            </p>

            <p>
              Contact us today to enquire about booking availability, number
              of dhol players, performance duration and pricing.
            </p>

            <ContactButtons />

            <p className="birthday-tagline">
              Punjabi Dholwala – Bringing Punjabi Beats, Happiness and
              Celebration to Your Special Moments in Pune!
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="birthday-section">
        <div className="birthday-container">
          <div className="birthday-section-heading birthday-reveal">
            <div className="birthday-eyebrow">
              Frequently Asked Questions
            </div>
            <h2>
              Frequently Asked Questions – Birthday & Private Celebration
              Dhol Players in Pune
            </h2>
            <p>
              Find answers to common questions about booking Punjabi Dhol
              performers for your celebrations.
            </p>
          </div>

          <div className="birthday-faq-list">
            {faqs.map((faq, index) => (
              <article
                className="birthday-faq birthday-reveal"
                key={faq.question}
              >
                <h3>
                  <i className="fa-solid fa-circle-question" />
                  {index + 1}. {faq.question}
                </h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default BirthdayPrivateCelebrations;
