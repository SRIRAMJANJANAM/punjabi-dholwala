
import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";

const PHONE_NUMBER = "919767881122";

const WHATSAPP_MESSAGE =
  "Hello Punjabi Dhol! I would like to enquire about booking Punjabi Dhol players for a religious or traditional ceremony in Pune.";

const eventServices = [
  {
    icon: "fa-place-of-worship",
    title: "Temple Festivals and Celebrations",
    description:
      "Temple festivals and religious celebrations bring communities together through devotion, traditions and festivities. Enquire about traditional dhol performances for suitable temple events, subject to venue guidelines and event customs.",
  },
  {
    icon: "fa-om",
    title: "Ganesh Chaturthi Celebrations",
    description:
      "Ganesh Chaturthi is one of the most celebrated festivals in Maharashtra. Traditional Dhol-Tasha performances are an important part of many Ganesh festival celebrations and processions in Pune. Enquire about suitable arrangements for housing society celebrations, community festivals and public processions.",
  },
  {
    icon: "fa-people-group",
    title: "Religious and Devotional Processions",
    description:
      "Traditional dhol performances can add a festive musical element to temple events, devotional gatherings and religious processions. Performance arrangements can be discussed according to the venue's guidelines and sound restrictions.",
  },
  {
    icon: "fa-house",
    title: "Traditional Indian Ceremonies",
    description:
      "Traditional ceremonies are special occasions that celebrate family values, culture and important milestones. Punjabi Dhol music can add excitement to suitable traditional celebrations and welcome ceremonies.",
    details: [
      "Traditional family ceremonies",
      "Religious celebration gatherings",
      "Housewarming functions",
      "Community welcome ceremonies",
      "Cultural and heritage celebrations",
      "Festival gatherings",
      "Special family occasions",
    ],
  },
  {
    icon: "fa-hands-praying",
    title: "Devotional and Cultural Celebrations",
    description:
      "Looking for traditional music to make your devotional or cultural event more memorable? Punjabi Dhol performances bring energetic rhythms and a vibrant atmosphere to suitable cultural celebrations.",
  },
  {
    icon: "fa-calendar-days",
    title: "Festival and Community Gatherings",
    description:
      "From community festivals to traditional processions, dhol music can create an engaging experience for participants and visitors. Performance arrangements can be discussed according to the nature of your event and the traditions you wish to maintain.",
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
    question: "Can I hire Punjabi Dhol players for religious events in Pune?",
    answer:
      "Yes, you can enquire about Punjabi Dhol performances for religious celebrations, temple festivals, community gatherings and devotional processions in Pune. Availability depends on your event date and location.",
  },
  {
    question:
      "Do you provide dhol players for Ganesh Chaturthi celebrations in Pune?",
    answer:
      "You can enquire about traditional dhol performances for Ganesh Chaturthi celebrations, community events and festival processions. Performance arrangements depend on availability and event requirements.",
  },
  {
    question:
      "Can I book dhol players for temple festivals and religious processions?",
    answer:
      "Yes, you can enquire about dhol performances for temple festivals, traditional processions and religious gatherings. The performance arrangements can be discussed according to the venue's guidelines and event customs.",
  },
  {
    question:
      "Do you provide dhol players for traditional Indian ceremonies?",
    answer:
      "You can enquire about Punjabi Dhol performances for traditional family functions, welcome ceremonies, cultural celebrations, housewarming events and other suitable occasions.",
  },
  {
    question:
      "Can I hire Punjabi Dhol players for devotional and cultural events?",
    answer:
      "Yes, Punjabi Dhol performances can be considered for suitable devotional gatherings, cultural celebrations, community festivals and traditional events.",
  },
  {
    question:
      "How much does it cost to hire dhol players for religious events in Pune?",
    answer:
      "The cost depends on the number of dhol players, event location, performance duration, travel arrangements and event requirements. Contact us for a customised quotation.",
  },
  {
    question:
      "Do you provide religious event dhol services in Baner, Wakad and Hinjewadi?",
    answer:
      "You can enquire about Punjabi Dhol performances in Baner, Wakad, Hinjewadi and other areas of Pune. Availability depends on the event date and location.",
  },
  {
    question:
      "How can I book dhol players for religious and traditional ceremonies in Pune?",
    answer:
      "Contact Punjabi Dholwala through the website or WhatsApp. Share your event date, venue, location, type of ceremony, performance duration and number of dhol players required to enquire about booking availability.",
  },
];

function ContactButtons({ message = WHATSAPP_MESSAGE }) {
  return (
    <div className="religious-contact-buttons">
      <a
        className="religious-btn religious-btn-call"
        href={`tel:+${PHONE_NUMBER}`}
      >
        <i className="fa-solid fa-phone" />
        Call Us
      </a>

      <a
        className="religious-btn religious-btn-whatsapp"
        href={`https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <i className="fa-brands fa-whatsapp" />
        WhatsApp Us
      </a>
    </div>
  );
}

function ReligiousTraditionalCeremonies() {
  useEffect(() => {
    if (!document.getElementById("font-awesome-religious")) {
      const link = document.createElement("link");
      link.id = "font-awesome-religious";
      link.rel = "stylesheet";
      link.href =
        "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css";
      document.head.appendChild(link);
    }

    const page = document.querySelector(".religious-page");
    if (!page) return;

    const elements = page.querySelectorAll(".religious-reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) =>
        element.classList.add("religious-visible")
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("religious-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px 50px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const benefits = [
    "Traditional Punjabi Dhol music and energetic beats.",
    "Suitable performances for festivals and cultural events.",
    "Enquiries for temple celebrations and processions.",
    "Entertainment for traditional family functions.",
    "Flexible performance arrangements.",
    "Booking assistance and event coordination.",
  ];

  const suitableEvents = [
    "Temple festivals and celebrations.",
    "Ganesh Chaturthi celebrations.",
    "Religious and devotional processions.",
    "Traditional welcome ceremonies.",
    "Community religious gatherings.",
    "Festival celebrations and cultural programmes.",
    "Special traditional occasions.",
  ];

  return (
    <>
      <Helmet>
        <title>
          Dhol Players for Religious &amp; Traditional Ceremonies in Pune
        </title>

        <meta
          name="description"
          content="Are you looking for professional Dhol Players for Religious and Traditional Ceremonies in Pune? Punjabi Dholwala brings traditional music, energetic dhol beats and cultural entertainment to religious celebrations, temple festivals, devotional processions and special traditional occasions."
        />

        <link
          rel="canonical"
          href="https://www.punjabidholwala.com/dhol-players-for-religious-traditional-ceremonies-pune"
        />
      </Helmet>

      <main className="religious-page">
        <style>{`
          .religious-page {
            --religious-navy: #082e5d;
            --religious-orange: #f36b08;
            --religious-cream: #fffaf1;
            --religious-text: #263449;
            --religious-muted: #64748b;
            width: 100%;
            background: #fff;
            color: var(--religious-text);
            overflow: hidden;
            font-family: inherit;
          }

          .religious-page *,
          .religious-page *::before,
          .religious-page *::after {
            box-sizing: border-box;
          }

          .religious-container {
            width: min(1160px, 91%);
            margin: 0 auto;
            min-width: 0;
          }

          /* HERO */
          .religious-hero {
            position: relative;
            z-index: 1;
            min-height: 440px;
            display: flex;
            align-items: center;
            padding: 76px 0 65px;
            background:
              linear-gradient(
                90deg,
                rgba(4, 25, 53, .94),
                rgba(8, 46, 93, .76),
                rgba(8, 46, 93, .34)
              ),
              url("/images/dhol-hero-1.jpg") center/cover no-repeat;
          }

          .religious-hero-content {
            position: relative;
            z-index: 2;
            width: 100%;
            max-width: 790px;
            min-width: 0;
            color: #fff;
            opacity: 1;
            animation: religiousHeroEnter .8s ease both;
          }

          @keyframes religiousHeroEnter {
            from {
              opacity: 0;
              transform: translateY(22px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .religious-eyebrow {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            flex-wrap: wrap;
            gap: 9px;
            max-width: 100%;
            color: #ffbd60;
            font-size: 13px;
            font-weight: 800;
            letter-spacing: 2px;
            line-height: 1.5;
            text-transform: uppercase;
            margin-bottom: 14px;
            white-space: normal;
            overflow-wrap: anywhere;
          }

          .religious-eyebrow i {
            animation: religiousDrumPulse 2s ease-in-out infinite;
          }

          @keyframes religiousDrumPulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.18); }
          }

          .religious-hero h1 {
            color: #fff;
            font-size: clamp(32px, 5vw, 53px);
            line-height: 1.14;
            font-weight: 800;
            margin: 0 0 17px;
            overflow-wrap: anywhere;
          }

          .religious-hero h1 span {
            color: #ff9b38;
          }

          .religious-hero p {
            color: rgba(255,255,255,.94);
            font-size: 15px;
            line-height: 1.8;
            margin: 0 0 13px;
          }

          /* CONTACT BUTTONS */
          .religious-contact-buttons {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 12px;
            margin-top: 23px;
          }

          .religious-btn {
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

          .religious-btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 8px 20px rgba(0,0,0,.18);
          }

          .religious-btn-call {
            background: var(--religious-orange);
            color: #fff;
          }

          .religious-btn-whatsapp {
            background: #20b965;
            color: #fff;
          }

          /* SECTIONS */
          .religious-section {
            padding: 43px 0;
          }

          .religious-section.religious-cream {
            background: var(--religious-cream);
          }

          .religious-section-heading {
            max-width: 820px;
            margin: 0 auto 25px;
            text-align: center;
          }

          .religious-section-heading .religious-eyebrow {
            color: var(--religious-orange);
            margin-bottom: 9px;
          }

          .religious-section-heading h2 {
            color: var(--religious-navy);
            font-size: clamp(25px, 3.5vw, 35px);
            line-height: 1.25;
            font-weight: 800;
            margin: 0 0 12px;
          }

          .religious-section-heading p {
            color: var(--religious-muted);
            font-size: 15px;
            line-height: 1.75;
            margin: 0;
          }

          .religious-copy {
            max-width: 930px;
            margin: 0 auto;
            text-align: center;
          }

          .religious-copy p {
            color: var(--religious-muted);
            font-size: 15px;
            line-height: 1.85;
            margin: 0 0 12px;
          }

          .religious-copy p:last-child {
            margin-bottom: 0;
          }

          /* SERVICE CARDS */
          .religious-service-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 18px;
          }

          .religious-service-card {
            min-width: 0;
            background: #fff;
            border: 1px solid #edf0f4;
            border-radius: 12px;
            padding: 22px 20px;
            text-align: center;
            box-shadow: 0 5px 20px rgba(8, 46, 93, .055);
            transition: transform .3s ease, box-shadow .3s ease, border-color .3s ease;
          }

          .religious-service-card:hover {
            transform: translateY(-6px);
            border-color: #f5b77f;
            box-shadow: 0 13px 28px rgba(8, 46, 93, .11);
          }

          .religious-service-icon {
            width: 49px;
            height: 49px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 11px;
            color: var(--religious-orange);
            background: #fff0e3;
            font-size: 21px;
            margin: 0 auto 14px;
            transition: .3s ease;
          }

          .religious-service-card:hover .religious-service-icon {
            background: var(--religious-orange);
            color: #fff;
            transform: rotate(-7deg) scale(1.06);
          }

          .religious-service-card h3 {
            color: var(--religious-navy);
            font-size: 17px;
            line-height: 1.4;
            font-weight: 800;
            margin: 0 0 9px;
          }

          .religious-service-card p {
            color: var(--religious-muted);
            font-size: 14px;
            line-height: 1.75;
            margin: 0;
          }

          .religious-detail-list {
            display: grid;
            gap: 8px;
            padding: 0;
            margin: 14px 0 0;
            list-style: none;
            text-align: left;
          }

          .religious-detail-list li {
            display: flex;
            align-items: flex-start;
            gap: 8px;
            color: var(--religious-text);
            font-size: 13px;
            line-height: 1.55;
          }

          .religious-detail-list li i {
            color: var(--religious-orange);
            margin-top: 3px;
            font-size: 12px;
          }

          /* BENEFITS */
          .religious-benefits {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px 22px;
            max-width: 900px;
            margin: 25px auto 0;
          }

          .religious-benefit {
            display: flex;
            align-items: flex-start;
            gap: 11px;
            padding: 13px 15px;
            background: #fff;
            border: 1px solid #f0e8dc;
            border-radius: 9px;
            color: var(--religious-text);
            font-size: 14px;
            line-height: 1.6;
            transition: transform .25s ease, border-color .25s ease;
          }

          .religious-benefit:hover {
            transform: translateY(-3px);
            border-color: #f5b77f;
          }

          .religious-benefit i {
            color: var(--religious-orange);
            margin-top: 3px;
            font-size: 16px;
          }

          /* LOCATIONS */
          .religious-location-grid {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 12px;
            margin-top: 24px;
          }

          .religious-location {
            min-width: 0;
            display: flex;
            align-items: center;
            gap: 9px;
            padding: 13px 12px;
            background: #fff;
            border: 1px solid #edf0f4;
            border-radius: 8px;
            color: var(--religious-navy);
            font-size: 14px;
            font-weight: 700;
            transition: .25s ease;
          }

          .religious-location:hover {
            border-color: var(--religious-orange);
            transform: translateY(-3px);
          }

          .religious-location i {
            flex-shrink: 0;
            color: var(--religious-orange);
          }

          /* FAQ */
          .religious-faq-list {
            max-width: 900px;
            margin: 0 auto;
            display: grid;
            gap: 11px;
          }

          .religious-faq {
            background: #fff;
            border: 1px solid #e9edf2;
            border-radius: 9px;
            padding: 17px 19px;
            transition: border-color .25s ease, box-shadow .25s ease;
          }

          .religious-faq:hover {
            border-color: #f4b47b;
            box-shadow: 0 5px 16px rgba(8,46,93,.06);
          }

          .religious-faq h3 {
            display: flex;
            align-items: flex-start;
            gap: 10px;
            color: var(--religious-navy);
            font-size: 15px;
            line-height: 1.5;
            font-weight: 800;
            margin: 0 0 7px;
          }

          .religious-faq h3 i {
            flex-shrink: 0;
            color: var(--religious-orange);
            margin-top: 3px;
          }

          .religious-faq p {
            color: var(--religious-muted);
            font-size: 14px;
            line-height: 1.75;
            margin: 0 0 0 25px;
          }

          /* CTA */
          .religious-cta {
            background:
              linear-gradient(
                110deg,
                rgba(5, 29, 60, .97),
                rgba(8, 46, 93, .93)
              ),
              url("/images/dhol-hero-2.jpg") center/cover no-repeat;
            padding: 48px 0;
            text-align: center;
          }

          .religious-cta-content {
            max-width: 830px;
            margin: 0 auto;
          }

          .religious-cta h2 {
            color: #fff;
            font-size: clamp(25px, 3.5vw, 35px);
            line-height: 1.25;
            font-weight: 800;
            margin: 0 0 13px;
          }

          .religious-cta p {
            color: rgba(255,255,255,.89);
            font-size: 15px;
            line-height: 1.8;
            margin: 0 0 12px;
          }

          .religious-cta .religious-contact-buttons {
            justify-content: center;
          }

          .religious-tagline {
            color: #ffbd60 !important;
            font-weight: 750;
            margin-top: 18px !important;
          }

          /* SCROLL ANIMATIONS - NOT USED ON HERO */
          .religious-reveal {
            opacity: 0;
            transform: translateY(22px);
            transition: opacity .65s ease, transform .65s ease;
          }

          .religious-reveal.religious-visible {
            opacity: 1;
            transform: translateY(0);
          }

          @media (max-width: 900px) {
            .religious-service-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
            }

            .religious-location-grid {
              grid-template-columns: repeat(3, minmax(0, 1fr));
            }
          }

          @media (max-width: 600px) {
            .religious-hero {
              min-height: auto;
              padding: 105px 0 48px;
              background-position: 58% center;
            }

            .religious-hero-content {
              width: 100%;
              max-width: 100%;
              text-align: left;
              animation-duration: .65s;
            }

            .religious-eyebrow {
              display: flex;
              width: fit-content;
              max-width: 100%;
              justify-content: flex-start;
              flex-wrap: wrap;
              font-size: 11px;
              letter-spacing: 1.4px;
              line-height: 1.6;
              margin-bottom: 13px;
            }

            .religious-hero h1 {
              font-size: clamp(30px, 8vw, 39px);
              line-height: 1.2;
              margin-bottom: 15px;
            }

            .religious-hero p {
              font-size: 14px;
              line-height: 1.75;
            }

            .religious-section {
              padding: 32px 0;
            }

            .religious-section-heading {
              margin-bottom: 20px;
            }

            .religious-section-heading h2 {
              font-size: 25px;
            }

            .religious-section-heading p,
            .religious-copy p {
              font-size: 14px;
            }

            .religious-service-grid {
              grid-template-columns: 1fr;
              gap: 13px;
            }

            .religious-service-card {
              padding: 19px;
            }

            .religious-benefits {
              grid-template-columns: 1fr;
              gap: 10px;
              margin-top: 19px;
            }

            .religious-location-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
              gap: 9px;
            }

            .religious-location {
              padding: 11px 9px;
              font-size: 12px;
            }

            .religious-faq {
              padding: 14px;
            }

            .religious-faq h3 {
              font-size: 14px;
            }

            .religious-faq p {
              font-size: 13px;
              margin-left: 0;
            }

            .religious-contact-buttons {
              gap: 9px;
            }

            .religious-btn {
              flex: 1;
              min-width: 0;
              padding: 11px 10px;
              font-size: 13px;
            }

            .religious-cta {
              padding: 38px 0;
            }

            .religious-cta p {
              font-size: 14px;
            }
          }

          @media (max-width: 360px) {
            .religious-hero {
              padding-top: 112px;
            }

            .religious-hero h1 {
              font-size: 29px;
            }

            .religious-location {
              font-size: 11px;
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .religious-page *,
            .religious-page *::before,
            .religious-page *::after {
              animation-duration: .01ms !important;
              transition-duration: .01ms !important;
              scroll-behavior: auto !important;
            }

            .religious-reveal {
              opacity: 1;
              transform: none;
            }
          }
        `}</style>

        {/* HERO SECTION - kept visible without scroll reveal */}
        <section className="religious-hero">
          <div className="religious-container">
            <div className="religious-hero-content">
              <div className="religious-eyebrow">
                <i className="fa-solid fa-drum" />
                Punjabi Dholwala
              </div>

              <h1>
                Dhol Players for{" "}
                <span>Religious & Traditional Ceremonies</span> in Pune
              </h1>

              <p>
                Are you looking for professional Dhol Players for Religious and
                Traditional Ceremonies in Pune? Punjabi Dholwala brings
                traditional music, energetic dhol beats and cultural
                entertainment to religious celebrations, temple festivals,
                devotional processions and special traditional occasions.
              </p>

              <p>
                Dhol music plays an important role in many Indian festivals and
                cultural celebrations. Its powerful rhythms create a festive
                atmosphere and bring people together during religious
                gatherings, community celebrations and traditional ceremonies.
              </p>

              <p>
                Whether you are organising a temple celebration, Ganesh festival,
                religious procession, traditional welcome ceremony or community
                event, Punjabi Dhol performances can add a memorable musical
                experience to your occasion.
              </p>

              <ContactButtons />
            </div>
          </div>
        </section>

        {/* PROFESSIONAL RELIGIOUS EVENTS */}
        <section className="religious-section">
          <div className="religious-container">
            <div className="religious-section-heading religious-reveal">
              <div className="religious-eyebrow">Traditional Celebrations</div>
              <h2>Professional Dhol Players for Religious Events in Pune</h2>
              <p>
                Religious festivals and traditional ceremonies are important
                parts of Indian culture. Music and traditional instruments help
                create a joyful atmosphere during many festive and devotional
                occasions.
              </p>
            </div>

            <div className="religious-copy religious-reveal">
              <p>
                If you are planning a religious event in Pune, you can enquire
                about Punjabi Dhol performances based on your event type, venue
                and requirements.
              </p>
              <p>Our religious event dhol services are suitable for:</p>
            </div>

            <div className="religious-benefits">
              {suitableEvents.map((item, index) => (
                <div className="religious-benefit religious-reveal" key={index}>
                  <i className="fa-solid fa-circle-check" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* RELIGIOUS AND TRADITIONAL SERVICES */}
        <section className="religious-section religious-cream">
          <div className="religious-container">
            <div className="religious-section-heading religious-reveal">
              <div className="religious-eyebrow">Our Event Services</div>
              <h2>Punjabi Dhol for Religious & Traditional Celebrations</h2>
              <p>
                Enquire about Punjabi Dhol performances for religious events,
                traditional ceremonies and cultural gatherings in Pune.
              </p>
            </div>

            <div className="religious-service-grid">
              {eventServices.map((service, index) => (
                <article
                  className="religious-service-card religious-reveal"
                  key={service.title}
                  style={{ transitionDelay: `${(index % 3) * 80}ms` }}
                >
                  <div className="religious-service-icon">
                    <i className={`fa-solid ${service.icon}`} />
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  {service.details && (
                    <ul className="religious-detail-list">
                      {service.details.map((detail) => (
                        <li key={detail}>
                          <i className="fa-solid fa-check" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="religious-section">
          <div className="religious-container">
            <div className="religious-section-heading religious-reveal">
              <div className="religious-eyebrow">Why Punjabi Dholwala</div>
              <h2>
                Why Choose Punjabi Dholwala for Religious & Traditional Events?
              </h2>
              <p>
                Choosing the right performers is important for creating a
                memorable celebration while respecting the nature of the
                occasion.
              </p>
            </div>

            <div className="religious-copy religious-reveal">
              <p>Reasons to enquire about Punjabi Dholwala:</p>
            </div>

            <div className="religious-benefits">
              {benefits.map((item, index) => (
                <div className="religious-benefit religious-reveal" key={index}>
                  <i className="fa-solid fa-circle-check" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PUNE LOCATIONS */}
        <section className="religious-section religious-cream">
          <div className="religious-container">
            <div className="religious-section-heading religious-reveal">
              <div className="religious-eyebrow">Our Service Areas</div>
              <h2>Dhol Players Available Across Pune</h2>
              <p>
                Looking for religious event dhol players near your location?
                You can enquire about Punjabi Dhol performances across Pune and
                nearby areas, subject to availability and travel arrangements.
              </p>
            </div>

            <div className="religious-copy religious-reveal">
              <p>Our target service locations include:</p>
            </div>

            <div className="religious-location-grid">
              {locations.map((location) => (
                <div
                  className="religious-location religious-reveal"
                  key={location}
                >
                  <i className="fa-solid fa-location-dot" />
                  <span>Dhol Players in {location}</span>
                </div>
              ))}
            </div>

            <div
              className="religious-copy religious-reveal"
              style={{ marginTop: 22 }}
            >
              <p>
                Contact us to confirm availability and booking arrangements for
                your religious or traditional event.
              </p>
            </div>
          </div>
        </section>

        {/* BOOKING CTA */}
        <section className="religious-cta">
          <div className="religious-container">
            <div className="religious-cta-content religious-reveal">
              <div className="religious-eyebrow">Enquire Today</div>

              <h2>
                Book Dhol Players for Religious & Traditional Ceremonies in Pune
              </h2>

              <p>
                Make your upcoming religious celebration or traditional ceremony
                more memorable with Punjabi Dhol performances.
              </p>

              <p>
                Whether you are planning a temple festival, Ganesh celebration,
                devotional procession, cultural programme or traditional family
                function, Punjabi Dholwala is ready to discuss your event
                requirements.
              </p>

              <p>
                Contact us today to enquire about booking availability, number
                of dhol players, performance duration and pricing.
              </p>

              <ContactButtons />

              <p className="religious-tagline">
                Punjabi Dholwala – Bringing Traditional Beats, Cultural Heritage
                and Celebration to Religious Events in Pune!
              </p>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="religious-section">
          <div className="religious-container">
            <div className="religious-section-heading religious-reveal">
              <div className="religious-eyebrow">Frequently Asked Questions</div>
              <h2>
                Frequently Asked Questions – Religious & Traditional Dhol
                Players in Pune
              </h2>
              <p>
                Find answers to common questions about booking Punjabi Dhol
                performers for religious and traditional events.
              </p>
            </div>

            <div className="religious-faq-list">
              {faqs.map((faq, index) => (
                <article className="religious-faq religious-reveal" key={index}>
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
    </>
  );
}

export default ReligiousTraditionalCeremonies;
