
import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";

const PHONE_NUMBER = "919767881122";

const whatsappLink = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(
  "Hello Punjabi Dholwala! I would like to enquire about booking dhol players for a festival or cultural event in Pune."
)}`;

const festivalTypes = [
  "Traditional Indian festivals",
  "Ganesh celebrations and community events",
  "Cultural festivals and exhibitions",
  "Punjabi festivals and Baisakhi celebrations",
  "Diwali and festive gatherings",
  "Public celebrations and community programmes",
  "College festivals and youth events",
];

const collegeEvents = [
  "College cultural festivals",
  "University annual celebrations",
  "Freshers' parties",
  "Farewell celebrations",
  "Youth festivals",
  "Inter-college competitions",
  "Dance and Bhangra performances",
];

const reasons = [
  "Traditional Punjabi Dhol beats.",
  "Energetic and engaging performances.",
  "Suitable for festivals and cultural celebrations.",
  "Entertainment for college and corporate events.",
  "Flexible performance arrangements based on event requirements.",
  "Booking assistance and event coordination.",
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
    question: "Can I hire Punjabi Dhol players for festivals in Pune?",
    answer:
      "Yes, you can enquire about Punjabi Dhol performances for festivals, traditional celebrations, community gatherings and public events in Pune. Availability depends on your event date and location.",
  },
  {
    question: "Do you provide dhol players for cultural events in Pune?",
    answer:
      "You can enquire about dhol performances for cultural programmes, traditional celebrations, community events, cultural associations and public functions.",
  },
  {
    question: "Can I book Punjabi Dhol players for college festivals?",
    answer:
      "Yes, Punjabi Dhol performances are suitable for college fests, university events, annual days, freshers' parties, farewell celebrations and student cultural programmes.",
  },
  {
    question:
      "Are Punjabi Dhol performances suitable for Ganesh festivals and Baisakhi celebrations?",
    answer:
      "Traditional dhol performances can add energy to Ganesh festival celebrations, Baisakhi events and other festive gatherings. Contact us to discuss your event requirements.",
  },
  {
    question: "Do you provide dhol players for corporate events and brand promotions?",
    answer:
      "You can enquire about Punjabi Dhol performances for corporate celebrations, product launches, promotional activities, mall events and brand activation programmes.",
  },
  {
    question:
      "How much does it cost to hire dhol players for cultural events in Pune?",
    answer:
      "The cost depends on the number of performers, event location, performance duration, travel arrangements and event requirements. Contact us for a customised quotation.",
  },
  {
    question: "Can I hire dhol players for events in Hinjewadi, Baner and Wakad?",
    answer:
      "You can enquire about dhol player availability in Hinjewadi, Baner, Wakad and other Pune locations. Service availability depends on the event schedule and travel arrangements.",
  },
  {
    question:
      "How can I book dhol players for a festival or cultural event in Pune?",
    answer:
      "Contact Punjabi Dholwala through the website or WhatsApp. Share your event date, venue, location, expected performance duration and number of dhol players required to enquire about booking availability.",
  },
];

function ContactButtons() {
  return (
    <div className="festival-contact-buttons">
      <a
        href={`tel:+${PHONE_NUMBER}`}
        className="festival-btn festival-call-btn"
      >
        <i className="fa-solid fa-phone" />
        Call Us
      </a>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="festival-btn festival-whatsapp-btn"
      >
        <i className="fa-brands fa-whatsapp" />
        WhatsApp Us
      </a>
    </div>
  );
}

function IconList({ items }) {
  return (
    <div className="festival-list">
      {items.map((item) => (
        <div className="festival-list-item festival-reveal" key={item}>
          <i className="fa-solid fa-circle-check" />
          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}

export default function FestivalsCulturalEvents() {
  useEffect(() => {
    if (!document.querySelector("#font-awesome-festival")) {
      const link = document.createElement("link");
      link.id = "font-awesome-festival";
      link.rel = "stylesheet";
      link.href =
        "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css";
      document.head.appendChild(link);
    }

    const elements = document.querySelectorAll(".festival-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("festival-visible");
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
          Dhol Players for Festival &amp; Cultural Events in Pune | Punjabi Dholwala
        </title>

        <meta
          name="description"
          content="Are you looking for professional Dhol Players for Festival and Cultural Events in Pune? Punjabi Dholwala brings the traditional beats of Punjab to festivals, cultural celebrations, community gatherings, college events and special occasions."
        />

        <link
          rel="canonical"
          href="https://www.punjabidholwala.com/dhol-players-for-festival-cultural-events-pune"
        />
      </Helmet>

      <main className="festival-page">
        <style>{`
          .festival-page {
            --festival-navy: #082e5d;
            --festival-orange: #f36b08;
            --festival-cream: #fffaf1;
            --festival-text: #263449;
            color: var(--festival-text);
            font-family: inherit;
            overflow: hidden;
          }

          .festival-page * {
            box-sizing: border-box;
          }

          .festival-container {
            width: min(1140px, 92%);
            margin: 0 auto;
          }

          .festival-hero {
            position: relative;
            padding: 85px 20px 80px;
            background:
              linear-gradient(110deg, rgba(4, 26, 53, .96), rgba(8, 46, 93, .88)),
              url("/images/dhol-hero-1.jpg") center/cover;
            color: #fff;
            text-align: center;
          }

          .festival-hero-content {
            max-width: 900px;
            margin: auto;
            animation: festivalFadeUp .8s ease both;
          }

          .festival-eyebrow {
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

          .festival-hero h1 {
            font-size: clamp(32px, 5vw, 52px);
            line-height: 1.2;
            margin: 0 auto 20px;
            color: #fff;
            font-weight: 800;
          }

          .festival-hero p {
            max-width: 800px;
            margin: 0 auto;
            color: #edf3fa;
            font-size: 16px;
            line-height: 1.85;
          }

          .festival-contact-buttons {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 12px;
            margin-top: 26px;
          }

          .festival-btn {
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

          .festival-call-btn {
            background: var(--festival-orange);
            color: #fff;
          }

          .festival-whatsapp-btn {
            background: #fff;
            color: #168447;
          }

          .festival-btn:hover {
            transform: translateY(-4px);
            box-shadow: 0 8px 20px rgba(0,0,0,.2);
          }

          .festival-section {
            padding: 46px 0;
          }

          .festival-section.festival-soft {
            background: var(--festival-cream);
          }

          .festival-heading {
            text-align: center;
            margin: 0 auto 27px;
            max-width: 900px;
          }

          .festival-heading h2 {
            color: var(--festival-navy);
            font-size: clamp(25px, 3.5vw, 35px);
            line-height: 1.3;
            margin: 0 0 12px;
            font-weight: 800;
          }

          .festival-heading p {
            color: #596779;
            font-size: 15px;
            line-height: 1.8;
            margin: 0 0 10px;
          }

          .festival-intro {
            max-width: 950px;
            margin: auto;
            text-align: center;
            font-size: 16px;
            line-height: 1.9;
            color: #4d5a6b;
          }

          .festival-intro p {
            margin: 0 0 13px;
          }

          .festival-feature-grid {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 18px;
          }

          .festival-feature-card {
            padding: 25px 23px;
            background: #fff;
            border: 1px solid #edf0f4;
            border-radius: 12px;
            box-shadow: 0 5px 20px rgba(8, 46, 93, .055);
            transition: transform .3s ease, box-shadow .3s ease;
          }

          .festival-feature-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 12px 28px rgba(8, 46, 93, .12);
          }

          .festival-feature-icon {
            width: 52px;
            height: 52px;
            display: grid;
            place-items: center;
            background: #fff0e3;
            color: var(--festival-orange);
            border-radius: 12px;
            font-size: 22px;
            margin-bottom: 16px;
            animation: festivalIconFloat 3s ease-in-out infinite;
          }

          .festival-feature-card h3 {
            color: var(--festival-navy);
            font-size: 19px;
            line-height: 1.45;
            margin: 0 0 11px;
          }

          .festival-feature-card p {
            font-size: 14px;
            line-height: 1.8;
            color: #5b6675;
            margin: 0 0 10px;
          }

          .festival-feature-card p:last-child {
            margin-bottom: 0;
          }

          .festival-list {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
            max-width: 950px;
            margin: 0 auto;
          }

          .festival-list-item {
            display: flex;
            align-items: flex-start;
            gap: 12px;
            background: #fff;
            border-radius: 9px;
            padding: 15px 17px;
            box-shadow: 0 3px 14px rgba(8, 46, 93, .05);
            line-height: 1.6;
            font-size: 14px;
          }

          .festival-list-item i {
            color: var(--festival-orange);
            font-size: 17px;
            margin-top: 3px;
          }

          .festival-location-grid {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 12px;
          }

          .festival-location {
            display: flex;
            align-items: center;
            gap: 9px;
            background: #fff;
            border: 1px solid #edf0f4;
            border-radius: 8px;
            padding: 14px;
            font-size: 14px;
            font-weight: 600;
            color: var(--festival-navy);
          }

          .festival-location i {
            color: var(--festival-orange);
          }

          .festival-location-note {
            text-align: center;
            color: #596779;
            font-size: 15px;
            line-height: 1.8;
            margin: 22px auto 0;
            max-width: 850px;
          }

          .festival-final-cta {
            background: linear-gradient(120deg, #082e5d, #10477f);
            color: #fff;
            text-align: center;
            padding: 48px 20px;
          }

          .festival-final-cta h2 {
            color: #fff;
            font-size: clamp(25px, 4vw, 36px);
            line-height: 1.3;
            margin: 0 0 15px;
          }

          .festival-final-cta p {
            color: #e9f0f8;
            max-width: 850px;
            margin: 0 auto 12px;
            line-height: 1.85;
            font-size: 15px;
          }

          .festival-final-cta strong {
            display: block;
            margin-top: 18px;
            color: #ffd09c;
            font-size: 17px;
            line-height: 1.6;
          }

          .festival-faq-list {
            max-width: 950px;
            margin: auto;
            display: grid;
            gap: 12px;
          }

          .festival-faq {
            border: 1px solid #e8edf2;
            border-radius: 9px;
            padding: 18px 20px;
            background: #fff;
          }

          .festival-faq h3 {
            display: flex;
            gap: 10px;
            align-items: flex-start;
            color: var(--festival-navy);
            font-size: 16px;
            line-height: 1.5;
            margin: 0 0 8px;
          }

          .festival-faq h3 i {
            color: var(--festival-orange);
            margin-top: 4px;
          }

          .festival-faq p {
            color: #5b6675;
            font-size: 14px;
            line-height: 1.8;
            margin: 0 0 0 27px;
          }

          .festival-reveal {
            opacity: 0;
            transform: translateY(22px);
            transition: opacity .65s ease, transform .65s ease;
          }

          .festival-reveal.festival-visible {
            opacity: 1;
            transform: translateY(0);
          }

          @keyframes festivalFadeUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }

          @keyframes festivalIconFloat {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-4px); }
          }

          @media (max-width: 900px) {
            .festival-location-grid {
              grid-template-columns: repeat(3, minmax(0, 1fr));
            }
          }

          @media (max-width: 600px) {
            .festival-hero {
              padding: 65px 18px;
            }

            .festival-hero p {
              font-size: 14px;
            }

            .festival-section {
              padding: 36px 0;
            }

            .festival-feature-grid,
            .festival-list {
              grid-template-columns: 1fr;
            }

            .festival-location-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
              gap: 9px;
            }

            .festival-location {
              padding: 12px 9px;
              font-size: 12px;
            }

            .festival-feature-card {
              padding: 21px 18px;
            }

            .festival-btn {
              padding: 12px 18px;
              font-size: 14px;
            }

            .festival-faq {
              padding: 15px;
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .festival-page *,
            .festival-page *::before,
            .festival-page *::after {
              animation-duration: .01ms !important;
              transition-duration: .01ms !important;
            }
          }
        `}</style>

        {/* Hero */}
        <section className="festival-hero">
          <div className="festival-hero-content">
            <span className="festival-eyebrow">Punjabi Dholwala</span>
            <h1>Dhol Players for Festival &amp; Cultural Events in Pune</h1>
            <p>
              Are you looking for professional{" "}
              <strong>Dhol Players for Festival and Cultural Events in Pune</strong>?
              Punjabi Dholwala brings the traditional beats of Punjab to
              festivals, cultural celebrations, community gatherings, college
              events and special occasions.
            </p>
            <ContactButtons />
          </div>
        </section>

        {/* Introduction */}
        <section className="festival-section">
          <div className="festival-container">
            <div className="festival-intro festival-reveal">
              <p>
                Our energetic Punjabi Dhol performances add excitement, rhythm
                and a vibrant atmosphere to every celebration. Whether you are
                organising a traditional festival, cultural programme, college
                fest, public event or community celebration, Punjabi Dhol music
                creates an unforgettable experience for audiences.
              </p>
              <p>
                We aim to bring the authentic spirit of Punjabi music and Bhangra
                beats to your events with engaging traditional dhol performances.
              </p>
            </div>
          </div>
        </section>

        {/* Festivals */}
        <section className="festival-section festival-soft">
          <div className="festival-container">
            <div className="festival-heading festival-reveal">
              <h2>Professional Punjabi Dhol Players for Festivals in Pune</h2>
              <p>
                Festivals are all about music, dance, happiness and togetherness.
                Traditional Punjabi Dhol music adds a special charm to festive
                celebrations and encourages people to participate in the
                excitement.
              </p>
              <p>
                If you are planning a festival in Pune, hiring Punjabi Dhol
                players can make your event more entertaining and memorable.
              </p>
              <p>Our festival dhol performances are suitable for:</p>
            </div>

            <IconList items={festivalTypes} />
          </div>
        </section>

        {/* Cultural Events */}
        <section className="festival-section">
          <div className="festival-container">
            <div className="festival-heading festival-reveal">
              <h2>Dhol Players for Cultural Events in Pune</h2>
              <p>
                Cultural events provide an opportunity to celebrate traditions,
                music and different communities. Punjabi Dhol performances bring
                energy and excitement to cultural programmes with powerful
                traditional beats.
              </p>
              <p>
                Whether it is a cultural association programme, a college
                cultural fest, a community gathering or a regional celebration,
                Punjabi Dhol can create an engaging atmosphere for participants
                and visitors.
              </p>
              <p>
                Make your cultural event more exciting with traditional Punjabi
                Dhol and lively Bhangra rhythms.
              </p>
            </div>
          </div>
        </section>

        {/* College Events */}
        <section className="festival-section festival-soft">
          <div className="festival-container">
            <div className="festival-heading festival-reveal">
              <h2>Punjabi Dhol Performances for College Festivals and Events</h2>
              <p>
                Planning a college fest, annual day celebration or student
                cultural programme? Punjabi Dhol performances are a great way
                to entertain students and create an energetic event atmosphere.
              </p>
              <p>Traditional dhol beats are perfect for:</p>
            </div>

            <IconList items={collegeEvents} />

            <p className="festival-location-note festival-reveal">
              Add the excitement of Punjabi music to your next college event in
              Pune.
            </p>
          </div>
        </section>

        {/* Community and Public Events */}
        <section className="festival-section">
          <div className="festival-container">
            <div className="festival-feature-grid">
              <article className="festival-feature-card festival-reveal">
                <div className="festival-feature-icon">
                  <i className="fa-solid fa-people-group" />
                </div>
                <h3>Dhol Players for Community and Public Events</h3>
                <p>
                  Make community celebrations more vibrant with professional
                  Punjabi Dhol performances. Dhol music is suitable for community
                  festivals, public gatherings, cultural associations, society
                  celebrations and local events.
                </p>
                <p>
                  Whether you are organising a small community function or a
                  large cultural celebration, you can enquire about suitable
                  dhol performance arrangements based on your event requirements.
                </p>
              </article>

              <article className="festival-feature-card festival-reveal">
                <div className="festival-feature-icon">
                  <i className="fa-solid fa-building" />
                </div>
                <h3>Punjabi Dhol for Corporate Festivals and Brand Promotions</h3>
                <p>
                  Looking for unique entertainment for your corporate festival
                  or promotional event? Punjabi Dhol performances can add a
                  traditional and energetic touch to business celebrations,
                  product launches, brand activations, mall promotions and
                  corporate gatherings.
                </p>
                <p>
                  Create a lively atmosphere for your employees, customers and
                  guests with engaging Punjabi Dhol performances.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="festival-section festival-soft">
          <div className="festival-container">
            <div className="festival-heading festival-reveal">
              <h2>
                Why Choose Punjabi Dholwala for Festival and Cultural Events?
              </h2>
              <p>
                Choosing the right performers is important for creating a
                memorable event experience. Punjabi Dholwala aims to make every
                celebration special with traditional Punjabi music and energetic
                performances.
              </p>
              <p>Reasons to enquire about our services:</p>
            </div>

            <IconList items={reasons} />
          </div>
        </section>

        {/* Locations */}
        <section className="festival-section">
          <div className="festival-container">
            <div className="festival-heading festival-reveal">
              <h2>Dhol Players Available for Events Across Pune</h2>
              <p>
                Looking for dhol players near your event location? You can
                enquire about Punjabi Dhol performances in different areas of
                Pune, including:
              </p>
            </div>

            <div className="festival-location-grid">
              {locations.map((location) => (
                <div
                  className="festival-location festival-reveal"
                  key={location}
                >
                  <i className="fa-solid fa-location-dot" />
                  <span>{location}</span>
                </div>
              ))}
            </div>

            <p className="festival-location-note festival-reveal">
              Contact us to confirm service availability, travel arrangements
              and booking details for your location.
            </p>
          </div>
        </section>

        {/* Booking CTA */}
        <section className="festival-final-cta">
          <div className="festival-container festival-reveal">
            <h2>
              Book Dhol Players for Festival and Cultural Events in Pune
            </h2>
            <p>
              Make your next festival or cultural celebration more exciting with
              traditional Punjabi Dhol performances.
            </p>
            <p>
              Whether you are organising a college fest, cultural programme,
              community celebration, corporate festival or public event, Punjabi
              Dholwala can help you plan suitable entertainment for your occasion.
            </p>
            <p>
              Contact us today to enquire about booking availability, number of
              dhol players, performance duration and pricing.
            </p>
            <strong>
              Punjabi Dholwala – Bringing the Energy of Punjabi Dhol to Festivals
              and Cultural Celebrations in Pune!
            </strong>
            <ContactButtons />
          </div>
        </section>

        {/* FAQs */}
        <section className="festival-section">
          <div className="festival-container">
            <div className="festival-heading festival-reveal">
              <h2>
                Frequently Asked Questions – Festival &amp; Cultural Event Dhol
                Players in Pune
              </h2>
            </div>

            <div className="festival-faq-list">
              {faqs.map((faq, index) => (
                <article
                  className="festival-faq festival-reveal"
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
    </>
  );
}
