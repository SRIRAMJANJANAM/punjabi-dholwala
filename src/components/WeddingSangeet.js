
import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";

const PHONE_NUMBER = "919767881122";

const whatsappLink = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(
  "Hello Punjabi Dholwala! I would like to enquire about booking Punjabi Dhol players for a wedding or event."
)}`;

const services = [
  {
    title: "Wedding Dhol Players in Pune",
    icon: "fa-ring",
    description:
      "Make your wedding celebrations more exciting with professional wedding dhol players in Pune. Traditional Punjabi Dhol performances are perfect for wedding ceremonies, bride and groom entries, wedding receptions and other special moments.",
    extra:
      "Our energetic dhol beats help create a festive atmosphere and make your wedding celebrations more enjoyable for family members and guests.",
  },
  {
    title: "Punjabi Dhol Players for Baraat in Pune",
    icon: "fa-drum",
    description:
      "A wedding baraat is one of the most exciting parts of an Indian wedding. Make the groom's entry more memorable with energetic Punjabi Dhol players for baraat in Pune.",
    extra:
      "From traditional Punjabi beats to lively Bhangra rhythms, dhol performances add excitement to the wedding procession and encourage guests to dance along.",
  },
  {
    title: "Bhangra Dhol Performances",
    icon: "fa-music",
    description:
      "Bring the authentic Punjabi celebration experience to your event with traditional Bhangra Dhol performances. The combination of powerful dhol beats and energetic rhythms creates an enjoyable atmosphere for guests of all ages.",
    extra:
      "Bhangra Dhol is an excellent choice for Punjabi weddings, cultural events, college festivals, community celebrations and private parties.",
  },
  {
    title: "Corporate Event Dhol Players in Pune",
    icon: "fa-briefcase",
    description:
      "Looking for something different to entertain your guests at a corporate event? Punjabi Dhol performances can add excitement to company celebrations, employee engagement activities, product launches, promotional events and business functions.",
    extra:
      "Make your corporate event more engaging with traditional Punjabi music and energetic dhol performances.",
  },
  {
    title: "Birthday Party and Private Event Dhol",
    icon: "fa-cake-candles",
    description:
      "Celebrate birthdays, anniversaries, family gatherings and private parties with exciting Punjabi Dhol music. Our performances can add a festive touch to your special occasions and create memorable moments for your guests.",
  },
];

const locations = [
  "Baner",
  "Hinjewadi",
  "Wakad",
  "Kothrud",
  "Viman Nagar",
  "Hadapsar",
  "Kharadi",
  "Pimpri-Chinchwad",
  "Aundh",
  "Koregaon Park",
  "Magarpatta",
  "Pimple Saudagar",
];

const reasons = [
  "Traditional Punjabi Dhol music and energetic beats.",
  "Suitable for weddings, baraat and private celebrations.",
  "Performances for corporate events and cultural functions.",
  "Flexible booking options based on event requirements.",
  "Event-specific performance planning.",
  "Friendly coordination and booking assistance.",
];

const faqs = [
  {
    question: "How can I book Punjabi Dhol players in Pune?",
    answer:
      "You can contact Punjabi Dholwala through the website or WhatsApp to enquire about availability. Share your event date, venue, location and performance requirements to discuss your booking.",
  },
  {
    question: "Do you provide dhol players for weddings in Pune?",
    answer:
      "Yes, you can enquire about Punjabi Dhol performances for wedding celebrations, groom entries, wedding receptions and other wedding-related functions.",
  },
  {
    question: "Can I hire Punjabi Dhol players for a wedding baraat in Pune?",
    answer:
      "Yes, Punjabi Dhol performances are a popular choice for wedding baraat processions. Contact us to discuss your preferred number of performers and event requirements.",
  },
  {
    question: "What types of events can I book dhol players for?",
    answer:
      "Dhol performances are suitable for weddings, baraat processions, birthday parties, corporate events, cultural festivals, college functions, anniversaries and private celebrations.",
  },
  {
    question: "Do you provide dhol players in Hinjewadi, Wakad and Baner?",
    answer:
      "You can enquire about dhol services in Hinjewadi, Wakad, Baner and other areas of Pune. Availability depends on the event date and location.",
  },
  {
    question: "How much does it cost to hire dhol players in Pune?",
    answer:
      "The booking cost depends on the number of dhol players, event location, performance duration, travel requirements and type of event. Contact us for a customised quotation.",
  },
  {
    question: "Can I book dhol players for corporate events and private parties?",
    answer:
      "Yes, you can enquire about Punjabi Dhol performances for corporate celebrations, promotional events, birthday parties, anniversaries and private functions.",
  },
  {
    question: "How early should I book Punjabi Dhol players for my event?",
    answer:
      "We recommend booking as early as possible, especially during the wedding season and popular festival dates. Early booking helps you check availability and plan your event entertainment in advance.",
  },
];

function ContactButtons() {
  return (
    <div className="wedding-contact-buttons">
      <a
        href={`tel:+${PHONE_NUMBER}`}
        className="wedding-btn wedding-call-btn"
      >
        <i className="fa-solid fa-phone" />
        Call Us
      </a>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="wedding-btn wedding-whatsapp-btn"
      >
        <i className="fa-brands fa-whatsapp" />
        WhatsApp Us
      </a>
    </div>
  );
}

export default function WeddingSangeet() {
  useEffect(() => {
    if (!document.querySelector("#font-awesome-wedding")) {
      const link = document.createElement("link");
      link.id = "font-awesome-wedding";
      link.rel = "stylesheet";
      link.href =
        "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css";
      document.head.appendChild(link);
    }

    const elements = document.querySelectorAll(".wedding-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("wedding-visible");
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
          Best Punjabi Dhol Players in Pune for Weddings &amp; Events
        </title>

        <meta
          name="description"
          content="Best Punjabi Dhol Players in Pune for Every Occasion. We can discuss your event requirements and help you plan the right entertainment."
        />

        <link
          rel="canonical"
          href="https://www.punjabidholwala.com/dhol-players-for-wedding-sangeet-pune"
        />
      </Helmet>

      <main className="wedding-page">
        <style>{`
          .wedding-page {
            --wedding-navy: #082e5d;
            --wedding-orange: #f36b08;
            --wedding-cream: #fffaf1;
            --wedding-text: #263449;
            color: var(--wedding-text);
            font-family: inherit;
            overflow: hidden;
          }

          .wedding-page * {
            box-sizing: border-box;
          }

          .wedding-container {
            width: min(1140px, 92%);
            margin: 0 auto;
          }

          .wedding-hero {
            position: relative;
            padding: 85px 20px 80px;
            background:
              linear-gradient(110deg, rgba(4, 26, 53, .96), rgba(8, 46, 93, .88)),
              url("/images/dhol-hero-2.jpg") center/cover;
            color: #fff;
            text-align: center;
          }

          .wedding-hero-content {
            max-width: 900px;
            margin: auto;
            animation: weddingFadeUp .8s ease both;
          }

          .wedding-eyebrow {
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

          .wedding-hero h1 {
            font-size: clamp(32px, 5vw, 52px);
            line-height: 1.2;
            margin: 0 auto 20px;
            color: #fff;
            font-weight: 800;
          }

          .wedding-hero p {
            max-width: 790px;
            margin: 0 auto;
            color: #edf3fa;
            font-size: 16px;
            line-height: 1.85;
          }

          .wedding-contact-buttons {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 12px;
            margin-top: 26px;
          }

          .wedding-btn {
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

          .wedding-call-btn {
            background: var(--wedding-orange);
            color: #fff;
          }

          .wedding-whatsapp-btn {
            background: #fff;
            color: #168447;
          }

          .wedding-btn:hover {
            transform: translateY(-4px);
            box-shadow: 0 8px 20px rgba(0,0,0,.2);
          }

          .wedding-section {
            padding: 46px 0;
          }

          .wedding-section.wedding-soft {
            background: var(--wedding-cream);
          }

          .wedding-heading {
            text-align: center;
            margin: 0 auto 27px;
            max-width: 900px;
          }

          .wedding-heading h2 {
            color: var(--wedding-navy);
            font-size: clamp(25px, 3.5vw, 35px);
            line-height: 1.3;
            margin: 0 0 12px;
            font-weight: 800;
          }

          .wedding-heading p {
            color: #596779;
            font-size: 15px;
            line-height: 1.8;
            margin: 0 0 10px;
          }

          .wedding-intro {
            max-width: 950px;
            margin: auto;
            text-align: center;
            font-size: 16px;
            line-height: 1.9;
            color: #4d5a6b;
          }

          .wedding-intro p {
            margin: 0 0 13px;
          }

          .wedding-service-grid {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 19px;
          }

          .wedding-service-card {
            padding: 25px 23px;
            background: #fff;
            border: 1px solid #edf0f4;
            border-radius: 12px;
            box-shadow: 0 5px 20px rgba(8, 46, 93, .055);
            transition: transform .3s ease, box-shadow .3s ease;
          }

          .wedding-service-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 12px 28px rgba(8, 46, 93, .12);
          }

          .wedding-service-icon {
            width: 52px;
            height: 52px;
            display: grid;
            place-items: center;
            background: #fff0e3;
            color: var(--wedding-orange);
            border-radius: 12px;
            font-size: 22px;
            margin-bottom: 16px;
            animation: weddingIconFloat 3s ease-in-out infinite;
          }

          .wedding-service-card h3 {
            color: var(--wedding-navy);
            font-size: 19px;
            line-height: 1.45;
            margin: 0 0 11px;
          }

          .wedding-service-card p {
            font-size: 14px;
            line-height: 1.8;
            color: #5b6675;
            margin: 0 0 10px;
          }

          .wedding-service-card p:last-child {
            margin-bottom: 0;
          }

          .wedding-reasons {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 13px;
            max-width: 950px;
            margin: auto;
          }

          .wedding-reason {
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

          .wedding-reason i {
            color: var(--wedding-orange);
            font-size: 18px;
            margin-top: 3px;
          }

          .wedding-location-grid {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 12px;
          }

          .wedding-location {
            display: flex;
            align-items: center;
            gap: 9px;
            background: #fff;
            border: 1px solid #edf0f4;
            border-radius: 8px;
            padding: 14px;
            font-size: 14px;
            font-weight: 600;
            color: var(--wedding-navy);
          }

          .wedding-location i {
            color: var(--wedding-orange);
          }

          .wedding-location-note {
            text-align: center;
            color: #596779;
            font-size: 15px;
            line-height: 1.8;
            margin: 22px auto 0;
            max-width: 850px;
          }

          .wedding-final-cta {
            background: linear-gradient(120deg, #082e5d, #10477f);
            color: #fff;
            text-align: center;
            padding: 48px 20px;
          }

          .wedding-final-cta h2 {
            color: #fff;
            font-size: clamp(25px, 4vw, 36px);
            line-height: 1.3;
            margin: 0 0 15px;
          }

          .wedding-final-cta p {
            color: #e9f0f8;
            max-width: 850px;
            margin: 0 auto 12px;
            line-height: 1.85;
            font-size: 15px;
          }

          .wedding-final-cta strong {
            display: block;
            margin-top: 18px;
            color: #ffd09c;
            font-size: 17px;
            line-height: 1.6;
          }

          .wedding-faq-list {
            max-width: 950px;
            margin: auto;
            display: grid;
            gap: 12px;
          }

          .wedding-faq {
            border: 1px solid #e8edf2;
            border-radius: 9px;
            padding: 18px 20px;
            background: #fff;
          }

          .wedding-faq h3 {
            display: flex;
            gap: 10px;
            align-items: flex-start;
            color: var(--wedding-navy);
            font-size: 16px;
            line-height: 1.5;
            margin: 0 0 8px;
          }

          .wedding-faq h3 i {
            color: var(--wedding-orange);
            margin-top: 4px;
          }

          .wedding-faq p {
            color: #5b6675;
            font-size: 14px;
            line-height: 1.8;
            margin: 0 0 0 27px;
          }

          .wedding-reveal {
            opacity: 0;
            transform: translateY(22px);
            transition: opacity .65s ease, transform .65s ease;
          }

          .wedding-reveal.wedding-visible {
            opacity: 1;
            transform: translateY(0);
          }

          @keyframes weddingFadeUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }

          @keyframes weddingIconFloat {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-4px); }
          }

          @media (max-width: 900px) {
            .wedding-location-grid {
              grid-template-columns: repeat(3, minmax(0, 1fr));
            }
          }

          @media (max-width: 600px) {
            .wedding-hero {
              padding: 65px 18px;
            }

            .wedding-hero p {
              font-size: 14px;
            }

            .wedding-section {
              padding: 36px 0;
            }

            .wedding-service-grid,
            .wedding-reasons {
              grid-template-columns: 1fr;
            }

            .wedding-location-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
              gap: 9px;
            }

            .wedding-location {
              padding: 12px 9px;
              font-size: 12px;
            }

            .wedding-service-card {
              padding: 21px 18px;
            }

            .wedding-btn {
              padding: 12px 18px;
              font-size: 14px;
            }

            .wedding-faq {
              padding: 15px;
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .wedding-page *,
            .wedding-page *::before,
            .wedding-page *::after {
              animation-duration: .01ms !important;
              transition-duration: .01ms !important;
            }
          }
        `}</style>

        {/* Hero */}
        <section className="wedding-hero">
          <div className="wedding-hero-content">
            <span className="wedding-eyebrow">Punjabi Dholwala</span>
            <h1>
              Professional Dhol Players in Pune for Weddings &amp; Events
            </h1>
            <p>
              Are you looking for professional{" "}
              <strong>Dhol Players in Pune</strong> to make your special
              occasions more energetic and memorable? Welcome to Punjabi
              Dholwala, your destination for traditional Punjabi Dhol
              performances for weddings, baraat processions, birthday parties,
              corporate events, cultural celebrations and private functions.
            </p>
            <ContactButtons />
          </div>
        </section>

        {/* Introduction */}
        <section className="wedding-section">
          <div className="wedding-container">
            <div className="wedding-intro wedding-reveal">
              <p>
                We bring the authentic beats of Punjabi Dhol to your
                celebrations with energetic performances that create an
                exciting atmosphere. Whether you are planning a grand wedding
                celebration, a groom's baraat entry or a special event, our
                Punjabi Dhol players add rhythm, excitement and traditional
                entertainment to every occasion.
              </p>
              <p>
                If you want to make your celebration unforgettable, book
                professional Punjabi Dhol players in Pune and experience the
                vibrant energy of Punjabi music.
              </p>
            </div>
          </div>
        </section>

        {/* Occasion Introduction */}
        <section className="wedding-section wedding-soft">
          <div className="wedding-container">
            <div className="wedding-heading wedding-reveal">
              <h2>Best Punjabi Dhol Players in Pune for Every Occasion</h2>
              <p>
                Punjabi Dhol is an important part of Indian celebrations,
                especially weddings and festive occasions. The powerful beats
                of traditional dhol music bring people together and encourage
                everyone to dance and celebrate.
              </p>
              <p>
                Our Dhol services are suitable for different types of events
                across Pune. Whether you need a single dhol player or a group
                performance, we can discuss your event requirements and help
                you plan the right entertainment.
              </p>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="wedding-section">
          <div className="wedding-container">
            <div className="wedding-heading wedding-reveal">
              <h2>Our Dhol Performances for Weddings and Events</h2>
            </div>

            <div className="wedding-service-grid">
              {services.map((service, index) => (
                <article
                  className="wedding-service-card wedding-reveal"
                  key={service.title}
                  style={{ transitionDelay: `${(index % 2) * 80}ms` }}
                >
                  <div className="wedding-service-icon">
                    <i className={`fa-solid ${service.icon}`} />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  {service.extra && <p>{service.extra}</p>}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Locations */}
        <section className="wedding-section wedding-soft">
          <div className="wedding-container">
            <div className="wedding-heading wedding-reveal">
              <h2>Dhol Players Available Across Pune</h2>
              <p>
                Looking for Punjabi Dhol players near your location? We aim to
                serve customers across Pune and nearby areas, subject to
                availability and travel arrangements.
              </p>
              <p>Our target service locations include:</p>
            </div>

            <div className="wedding-location-grid">
              {locations.map((location) => (
                <div
                  className="wedding-location wedding-reveal"
                  key={location}
                >
                  <i className="fa-solid fa-location-dot" />
                  <span>Dhol Players in {location}</span>
                </div>
              ))}
            </div>

            <p className="wedding-location-note wedding-reveal">
              Contact us to check availability and booking options for your
              event location.
            </p>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="wedding-section">
          <div className="wedding-container">
            <div className="wedding-heading wedding-reveal">
              <h2>Why Choose Punjabi Dholwala in Pune?</h2>
              <p>
                Choosing the right dhol performers can make a big difference
                to your celebration. Punjabi Dholwala aims to provide
                energetic traditional performances and a memorable
                entertainment experience.
              </p>
              <p>Here are some reasons to consider our dhol services:</p>
            </div>

            <div className="wedding-reasons">
              {reasons.map((reason) => (
                <div
                  className="wedding-reason wedding-reveal"
                  key={reason}
                >
                  <i className="fa-solid fa-circle-check" />
                  <span>{reason}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Booking CTA */}
        <section className="wedding-final-cta">
          <div className="wedding-container wedding-reveal">
            <h2>Book Professional Dhol Players in Pune</h2>
            <p>
              Make your upcoming celebration more exciting with traditional
              Punjabi Dhol performances. Whether you need wedding dhol
              players, baraat dhol performers, Bhangra Dhol or entertainment
              for a corporate event, Punjabi Dholwala is ready to discuss your
              requirements.
            </p>
            <p>
              Contact us today to enquire about availability, performance
              duration, number of dhol players and booking charges.
            </p>
            <strong>
              Book Punjabi Dhol Players in Pune and bring the energetic spirit
              of Punjab to your celebration!
            </strong>
            <ContactButtons />
          </div>
        </section>

        {/* FAQs */}
        <section className="wedding-section">
          <div className="wedding-container">
            <div className="wedding-heading wedding-reveal">
              <h2>
                Frequently Asked Questions About Dhol Players in Pune
              </h2>
            </div>

            <div className="wedding-faq-list">
              {faqs.map((faq, index) => (
                <article
                  className="wedding-faq wedding-reveal"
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
