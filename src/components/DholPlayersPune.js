
import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";

const PHONE_NUMBER = "919767881122";

const whatsappLink = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(
  "Hello Punjabi Dholwala! I would like to enquire about booking dhol players in Pune."
)}`;

const services = [
  {
    title: "Punjabi Dhol Players in Pune",
    icon: "fa-drum",
    description:
      "Bring the authentic spirit of Punjab to your celebrations with traditional Punjabi Dhol performances. Punjabi Dhol is known for its energetic beats and lively rhythms, making it a popular choice for weddings, Bhangra performances, birthday parties and special occasions.",
  },
  {
    title: "Wedding Dhol Players in Pune",
    icon: "fa-ring",
    description:
      "Make your wedding celebrations more memorable with professional wedding dhol players. Traditional dhol performances are suitable for baraat processions, groom entries, bride and groom welcomes, wedding receptions and pre-wedding celebrations.",
  },
  {
    title: "Dhol Players for Corporate Events",
    icon: "fa-briefcase",
    description:
      "Add a unique entertainment experience to your business celebrations with Punjabi Dhol performances. Dhol music is suitable for corporate parties, annual day celebrations, product launches, brand promotions, exhibitions and employee engagement events.",
  },
  {
    title: "Dhol Players for Festivals and Cultural Events",
    icon: "fa-calendar-days",
    description:
      "Celebrate festivals and cultural occasions with traditional dhol music. Our dhol services can be considered for cultural programmes, college festivals, community celebrations, public events and festive gatherings.",
  },
  {
    title: "Dhol Players for Birthday Parties and Private Celebrations",
    icon: "fa-cake-candles",
    description:
      "Make birthdays, anniversaries, family gatherings and private parties more exciting with energetic Punjabi Dhol performances. Add a special touch to surprise celebrations, cake-cutting entries and milestone birthday parties.",
  },
  {
    title: "Dhol Players for Religious and Traditional Ceremonies",
    icon: "fa-hands-praying",
    description:
      "Traditional music adds a festive element to many religious and cultural occasions. Enquire about dhol performances for temple celebrations, religious processions, traditional ceremonies and community gatherings.",
  },
];

const reasons = [
  "Traditional Punjabi Dhol music and energetic beats.",
  "Performances for weddings and special occasions.",
  "Suitable entertainment for corporate and private events.",
  "Dhol performances for festivals and cultural celebrations.",
  "Flexible booking arrangements based on event requirements.",
  "Assistance with event planning and booking enquiries.",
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
    question: "How can I book professional Dhol Players in Pune?",
    answer:
      "You can contact Punjabi Dholwala through the website or WhatsApp to enquire about bookings. Share your event date, venue, location and performance requirements to check availability.",
  },
  {
    question: "What types of events do your dhol players perform at?",
    answer:
      "You can enquire about dhol performances for weddings, baraat processions, birthday parties, corporate events, cultural festivals, religious ceremonies, private parties and family celebrations.",
  },
  {
    question: "Do you provide Punjabi Dhol players for weddings in Pune?",
    answer:
      "You can enquire about Punjabi Dhol performances for wedding celebrations, groom entries, baraat processions, receptions and pre-wedding functions.",
  },
  {
    question: "Can I hire dhol players for birthday parties and private events?",
    answer:
      "Yes, you can enquire about dhol performances for birthday parties, anniversaries, house parties, family functions, surprise celebrations and private gatherings.",
  },
  {
    question: "Do you provide dhol players for corporate and cultural events?",
    answer:
      "You can enquire about performances for corporate parties, product launches, brand promotions, annual day celebrations, college festivals and cultural programmes.",
  },
  {
    question: "How much does it cost to hire Dhol Players in Pune?",
    answer:
      "The booking cost depends on the number of dhol players, event location, performance duration, travel arrangements and type of event. Contact us for a customised quotation.",
  },
  {
    question: "Do you provide dhol players in Baner, Wakad, Hinjewadi and Kharadi?",
    answer:
      "You can enquire about dhol performance availability in Baner, Wakad, Hinjewadi, Kharadi and other areas of Pune. Availability depends on your event date and location.",
  },
  {
    question: "How early should I book dhol players for my event?",
    answer:
      "We recommend enquiring and booking as early as possible, especially during wedding seasons, festivals and popular event dates. Early enquiries help you check availability and plan your entertainment arrangements.",
  },
];

function ContactButtons() {
  return (
    <div className="pune-contact-buttons">
      <a href={`tel:+${PHONE_NUMBER}`} className="pune-btn pune-call-btn">
        <i className="fa-solid fa-phone" aria-hidden="true" />
        Call Us
      </a>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="pune-btn pune-whatsapp-btn"
      >
        <i className="fa-brands fa-whatsapp" aria-hidden="true" />
        WhatsApp Us
      </a>
    </div>
  );
}

export default function DholPlayersPune() {
  useEffect(() => {
    if (!document.querySelector("#font-awesome-pune")) {
      const link = document.createElement("link");
      link.id = "font-awesome-pune";
      link.rel = "stylesheet";
      link.href =
        "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css";
      document.head.appendChild(link);
    }

    const elements = document.querySelectorAll(".pune-reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) =>
        element.classList.add("pune-visible")
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("pune-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Helmet>
        <title>
          Professional Dhol Players in Pune for All Types of Events
        </title>

        <meta
          name="description"
          content="Are you searching for professional Dhol Players in Pune to make your celebrations more energetic and memorable? Call Shubham Bhatt and Team Today"
        />

        <link
          rel="canonical"
          href="https://www.punjabidholwala.com/dhol-players-in-pune"
        />
      </Helmet>

      <main className="pune-page">
        <style>{`
          .pune-page {
            --pune-navy: #082e5d;
            --pune-orange: #f36b08;
            --pune-cream: #fffaf1;
            --pune-text: #263449;
            color: var(--pune-text);
            font-family: inherit;
            overflow: hidden;
          }

          .pune-page * {
            box-sizing: border-box;
          }

          .pune-container {
            width: min(1140px, 92%);
            margin: 0 auto;
          }

          .pune-hero {
            position: relative;
            padding: 85px 20px 80px;
            background:
              linear-gradient(110deg, rgba(4, 26, 53, .96), rgba(8, 46, 93, .88)),
              url("/images/dhol-hero-1.jpg") center/cover;
            color: #fff;
            text-align: center;
          }

          .pune-hero-content {
            max-width: 900px;
            margin: auto;
            animation: puneFadeUp .8s ease both;
          }

          .pune-eyebrow {
            display: inline-block;
            color: #ffd09c;
            border: 1px solid rgba(255, 208, 156, .5);
            padding: 8px 18px;
            border-radius: 30px;
            font-size: 13px;
            font-weight: 700;
            letter-spacing: 1.3px;
            text-transform: uppercase;
            margin-bottom: 20px;
          }

          .pune-hero h1 {
            font-size: clamp(32px, 5vw, 52px);
            line-height: 1.2;
            margin: 0 auto 20px;
            color: #fff;
            font-weight: 800;
          }

          .pune-hero p {
            max-width: 790px;
            margin: 0 auto;
            color: #edf3fa;
            font-size: 16px;
            line-height: 1.85;
          }

          .pune-contact-buttons {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 12px;
            margin-top: 26px;
          }

          .pune-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            padding: 13px 25px;
            border-radius: 7px;
            text-decoration: none;
            font-weight: 700;
            font-size: 15px;
            transition: .3s ease;
          }

          .pune-call-btn {
            background: var(--pune-orange);
            color: #fff;
          }

          .pune-whatsapp-btn {
            background: #fff;
            color: #168447;
          }

          .pune-btn:hover {
            transform: translateY(-4px);
            box-shadow: 0 8px 20px rgba(0,0,0,.2);
          }

          .pune-section {
            padding: 48px 0;
          }

          .pune-section.pune-soft {
            background: var(--pune-cream);
          }

          .pune-section-heading {
            text-align: center;
            margin: 0 auto 28px;
            max-width: 850px;
          }

          .pune-section-heading h2 {
            color: var(--pune-navy);
            font-size: clamp(25px, 3.5vw, 35px);
            line-height: 1.3;
            margin: 0 0 12px;
            font-weight: 800;
          }

          .pune-section-heading p {
            color: #596779;
            font-size: 15px;
            line-height: 1.8;
            margin: 0;
          }

          .pune-intro {
            max-width: 950px;
            margin: auto;
            text-align: center;
            font-size: 16px;
            line-height: 1.9;
            color: #4d5a6b;
          }

          .pune-intro p {
            margin: 0 0 13px;
          }

          .pune-service-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 18px;
          }

          .pune-service-card {
            padding: 25px 22px;
            background: #fff;
            border: 1px solid #edf0f4;
            border-radius: 12px;
            box-shadow: 0 5px 20px rgba(8, 46, 93, .055);
            transition: transform .3s ease, box-shadow .3s ease;
          }

          .pune-service-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 12px 28px rgba(8, 46, 93, .12);
          }

          .pune-service-icon {
            width: 52px;
            height: 52px;
            display: grid;
            place-items: center;
            background: #fff0e3;
            color: var(--pune-orange);
            border-radius: 12px;
            font-size: 22px;
            margin-bottom: 17px;
            animation: puneIconFloat 3s ease-in-out infinite;
          }

          .pune-service-card h3 {
            color: var(--pune-navy);
            font-size: 18px;
            line-height: 1.45;
            margin: 0 0 10px;
          }

          .pune-service-card p {
            font-size: 14px;
            line-height: 1.8;
            color: #5b6675;
            margin: 0;
          }

          .pune-reasons {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 13px;
            max-width: 950px;
            margin: auto;
          }

          .pune-reason {
            display: flex;
            align-items: flex-start;
            gap: 13px;
            background: #fff;
            border-radius: 9px;
            padding: 17px;
            box-shadow: 0 3px 14px rgba(8, 46, 93, .05);
            line-height: 1.6;
            font-size: 15px;
          }

          .pune-reason i {
            color: var(--pune-orange);
            font-size: 18px;
            margin-top: 3px;
          }

          .pune-location-grid {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 12px;
          }

          .pune-location {
            display: flex;
            align-items: center;
            gap: 10px;
            background: #fff;
            border: 1px solid #edf0f4;
            border-radius: 8px;
            padding: 14px;
            font-size: 14px;
            font-weight: 600;
            color: var(--pune-navy);
          }

          .pune-location i {
            color: var(--pune-orange);
          }

          .pune-location-note {
            text-align: center;
            color: #596779;
            font-size: 15px;
            line-height: 1.8;
            margin: 22px auto 0;
            max-width: 850px;
          }

          .pune-final-cta {
            background: linear-gradient(120deg, #082e5d, #10477f);
            color: #fff;
            text-align: center;
            padding: 48px 20px;
          }

          .pune-final-cta h2 {
            color: #fff;
            font-size: clamp(25px, 4vw, 36px);
            line-height: 1.3;
            margin: 0 0 15px;
          }

          .pune-final-cta p {
            color: #e9f0f8;
            max-width: 850px;
            margin: 0 auto;
            line-height: 1.85;
            font-size: 15px;
          }

          .pune-final-cta strong {
            display: block;
            margin-top: 18px;
            color: #ffd09c;
            font-size: 17px;
          }

          .pune-faq-list {
            max-width: 950px;
            margin: auto;
            display: grid;
            gap: 12px;
          }

          .pune-faq {
            border: 1px solid #e8edf2;
            border-radius: 9px;
            padding: 18px 20px;
            background: #fff;
          }

          .pune-faq h3 {
            display: flex;
            gap: 10px;
            align-items: flex-start;
            color: var(--pune-navy);
            font-size: 16px;
            line-height: 1.5;
            margin: 0 0 8px;
          }

          .pune-faq h3 i {
            color: var(--pune-orange);
            margin-top: 4px;
          }

          .pune-faq p {
            color: #5b6675;
            font-size: 14px;
            line-height: 1.8;
            margin: 0 0 0 27px;
          }

          .pune-reveal {
            opacity: 0;
            transform: translateY(22px);
            transition: opacity .65s ease, transform .65s ease;
          }

          .pune-reveal.pune-visible {
            opacity: 1;
            transform: translateY(0);
          }

          @keyframes puneFadeUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes puneIconFloat {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-4px); }
          }

          @media (max-width: 900px) {
            .pune-service-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
            }

            .pune-location-grid {
              grid-template-columns: repeat(3, minmax(0, 1fr));
            }
          }

          @media (max-width: 600px) {
            .pune-hero {
              padding: 65px 18px;
            }

            .pune-hero p {
              font-size: 14px;
            }

            .pune-section {
              padding: 36px 0;
            }

            .pune-service-grid,
            .pune-reasons {
              grid-template-columns: 1fr;
            }

            .pune-location-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
              gap: 9px;
            }

            .pune-location {
              padding: 12px 9px;
              font-size: 12px;
            }

            .pune-service-card {
              padding: 21px 18px;
            }

            .pune-btn {
              padding: 12px 18px;
              font-size: 14px;
            }

            .pune-faq {
              padding: 15px;
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .pune-page *,
            .pune-page *::before,
            .pune-page *::after {
              animation-duration: .01ms !important;
              transition-duration: .01ms !important;
            }
          }
        `}</style>

        {/* Hero */}
        <section className="pune-hero">
          <div className="pune-hero-content">
            <span className="pune-eyebrow">Punjabi Dholwala</span>

            <h1>
              Professional Dhol Players in Pune for All Types of Events
            </h1>

            <p>
              Are you searching for professional{" "}
              <strong>Dhol Players in Pune</strong> to make your
              celebrations more energetic and memorable? Welcome to
              Punjabi Dholwala, your destination for traditional Punjabi
              Dhol music and exciting live dhol performances for weddings,
              parties, festivals, corporate events, cultural programmes
              and private celebrations.
            </p>

            <ContactButtons />
          </div>
        </section>

        {/* Introduction */}
        <section className="pune-section">
          <div className="pune-container">
            <div className="pune-intro pune-reveal">
              <p>
                Dhol music brings energy, excitement and happiness to every
                occasion. Whether you are planning a grand wedding
                celebration, a birthday party, a corporate function or a
                traditional festival, professional dhol players can create
                an unforgettable atmosphere for your guests.
              </p>

              <p>
                If you are looking for experienced and energetic Dhol
                Players in Pune, get in touch with Punjabi Dholwala to
                discuss your event requirements and booking options.
              </p>
            </div>
          </div>
        </section>

        {/* Booking */}
        <section className="pune-section pune-soft">
          <div className="pune-container">
            <div className="pune-section-heading pune-reveal">
              <h2>Book Professional Dhol Players in Pune</h2>

              <p>
                Make your special occasions more exciting with traditional
                dhol beats and energetic live performances. Our dhol
                services are suitable for different types of events, from
                small private gatherings to large celebrations.
              </p>

              <p style={{ marginTop: 12 }}>
                Whether you need dhol players for a special entry, a wedding
                procession, a cultural programme or a festive celebration,
                you can enquire about suitable performance arrangements
                based on your event requirements.
              </p>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="pune-section">
          <div className="pune-container">
            <div className="pune-section-heading pune-reveal">
              <h2>Our Dhol Services in Pune</h2>
            </div>

            <div className="pune-service-grid">
              {services.map((service, index) => (
                <article
                  className="pune-service-card pune-reveal"
                  key={service.title}
                  style={{
                    transitionDelay: `${(index % 3) * 80}ms`,
                  }}
                >
                  <div className="pune-service-icon">
                    <i
                      className={`fa-solid ${service.icon}`}
                      aria-hidden="true"
                    />
                  </div>

                  <h3>
                    {index + 1}. {service.title}
                  </h3>

                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="pune-section pune-soft">
          <div className="pune-container">
            <div className="pune-section-heading pune-reveal">
              <h2>Why Choose Punjabi Dholwala in Pune?</h2>

              <p>
                Choosing the right dhol performers can make your celebration
                more enjoyable and memorable. Punjabi Dholwala aims to
                provide energetic traditional music performances for
                different types of occasions.
              </p>

              <p style={{ marginTop: 10 }}>
                Here are some reasons to enquire about our services:
              </p>
            </div>

            <div className="pune-reasons">
              {reasons.map((reason) => (
                <div className="pune-reason pune-reveal" key={reason}>
                  <i
                    className="fa-solid fa-circle-check"
                    aria-hidden="true"
                  />
                  <span>{reason}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Locations */}
        <section className="pune-section">
          <div className="pune-container">
            <div className="pune-section-heading pune-reveal">
              <h2>Dhol Players Available Across Pune</h2>

              <p>
                Looking for Dhol Players near your location in Pune? You can
                enquire about our dhol performance services in different
                areas of Pune and nearby locations, subject to availability.
              </p>

              <p style={{ marginTop: 10 }}>
                Our target service locations include:
              </p>
            </div>

            <div className="pune-location-grid">
              {locations.map((location) => (
                <div className="pune-location pune-reveal" key={location}>
                  <i
                    className="fa-solid fa-location-dot"
                    aria-hidden="true"
                  />

                  <span>
                    {location === "Pimpri-Chinchwad"
                      ? "Dhol Players in Pimpri-Chinchwad"
                      : `Dhol Players in ${location}`}
                  </span>
                </div>
              ))}
            </div>

            <p className="pune-location-note pune-reveal">
              Contact us to check availability and booking arrangements for
              your event location.
            </p>
          </div>
        </section>

        {/* Final CTA */}
        <section className="pune-final-cta">
          <div className="pune-container pune-reveal">
            <h2>
              Book the Best Dhol Players in Pune for Your Next Event
            </h2>

            <p>
              Looking for energetic and professional Dhol Players in Pune?
              Punjabi Dholwala is ready to discuss your event requirements
              and help you plan an exciting traditional music performance.
            </p>

            <p style={{ marginTop: 12 }}>
              Whether you are organising a wedding, birthday party,
              corporate event, festival, cultural programme or private
              celebration, make your special occasion more memorable with
              the energetic beats of Punjabi Dhol.
            </p>

            <p style={{ marginTop: 12 }}>
              Contact us today to enquire about booking availability,
              number of dhol players, performance duration and pricing.
            </p>

            <strong>
              Punjabi Dholwala – Your Destination for Energetic Dhol
              Performances in Pune!
            </strong>

            <ContactButtons />
          </div>
        </section>

        {/* FAQs */}
        <section className="pune-section">
          <div className="pune-container">
            <div className="pune-section-heading pune-reveal">
              <h2>Frequently Asked Questions – Dhol Players in Pune</h2>
            </div>

            <div className="pune-faq-list">
              {faqs.map((faq, index) => (
                <article
                  className="pune-faq pune-reveal"
                  key={faq.question}
                >
                  <h3>
                    <i
                      className="fa-solid fa-circle-question"
                      aria-hidden="true"
                    />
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
