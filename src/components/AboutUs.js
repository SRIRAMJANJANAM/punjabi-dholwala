
import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";

const PHONE_NUMBER = "+919767881122";
const WHATSAPP_NUMBER = "919767881122";

const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hello Punjabi Dhol! I would like to enquire about your dhol services and booking."
)}`;

const services = [
  {
    title: "Wedding Dhol Players",
    description:
      "Make your wedding celebrations more energetic with traditional Punjabi dhol performances.",
    image: "/images/about-event.jpg",
    fallback:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85",
    icon: "fa-solid fa-ring",
  },
  {
    title: "Baraat Dhol Players",
    description:
      "Add excitement to the groom's entry and wedding baraat procession with powerful dhol beats.",
    image: "/images/baraat-dj.jpg",
    fallback:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=85",
    icon: "fa-solid fa-music",
  },
  {
    title: "Bhangra Dhol Performances",
    description:
      "Experience authentic Punjabi music and traditional Bhangra rhythms at your celebration.",
    image: "/images/bhangra-dance.jpg",
    fallback:
      "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=900&q=85",
    icon: "fa-solid fa-person-running",
  },
  {
    title: "Corporate & Special Events",
    description:
      "Make corporate celebrations, brand promotions and special events more entertaining.",
    image: "/images/dhol-hero-2.jpg",
    fallback:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=85",
    icon: "fa-solid fa-building",
  },
  {
    title: "Birthday Party Dhol",
    description:
      "Celebrate birthdays and private occasions with energetic Punjabi dhol music.",
    image: "/images/dance.jpg",
    fallback:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=85",
    icon: "fa-solid fa-cake-candles",
  },
  {
    title: "Cultural Events & Festivals",
    description:
      "Bring traditional Punjabi music and cultural entertainment to festivals and gatherings.",
    image: "/images/about-dhol.jpg",
    fallback:
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=85",
    icon: "fa-solid fa-calendar-days",
  },
];

const benefits = [
  {
    title: "Professional Performers",
    description:
      "Professional and energetic dhol performers for your special occasions.",
    icon: "fa-solid fa-user-check",
  },
  {
    title: "Authentic Punjabi Beats",
    description:
      "Traditional Punjabi music and authentic dhol rhythms that bring celebrations to life.",
    icon: "fa-solid fa-drum",
  },
  {
    title: "Events of Every Kind",
    description:
      "Suitable for weddings, parties, festivals and corporate celebrations.",
    icon: "fa-solid fa-champagne-glasses",
  },
  {
    title: "Memorable Performances",
    description:
      "Energetic performances that make your special moments more memorable.",
    icon: "fa-solid fa-star",
  },
  {
    title: "Flexible Booking",
    description:
      "Booking options based on your event requirements and celebration plans.",
    icon: "fa-solid fa-calendar-check",
  },
  {
    title: "Dedicated Service",
    description:
      "A dedicated approach to making your celebration special and enjoyable.",
    icon: "fa-solid fa-heart",
  },
];

function ImageWithFallback({
  src,
  fallback,
  alt,
  className = "",
}) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={(event) => {
        if (event.currentTarget.dataset.fallbackUsed) return;

        event.currentTarget.dataset.fallbackUsed = "true";
        event.currentTarget.src = fallback;
      }}
    />
  );
}

function ContactButtons() {
  return (
    <div className="about-contact-buttons">
      <a
        href={`tel:${PHONE_NUMBER}`}
        className="about-contact-btn about-call-btn"
      >
        <i className="fa-solid fa-phone" aria-hidden="true" />
        Call Us
      </a>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="about-contact-btn about-whatsapp-btn"
      >
        <i className="fa-brands fa-whatsapp" aria-hidden="true" />
        WhatsApp Us
      </a>
    </div>
  );
}

export default function AboutUs() {
  useEffect(() => {
    if (!document.querySelector('link[data-about-fontawesome="true"]')) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href =
        "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css";
      link.dataset.aboutFontawesome = "true";
      document.head.appendChild(link);
    }

    const elements = document.querySelectorAll(
      ".about-page .about-reveal"
    );

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) =>
        element.classList.add("about-visible")
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("about-visible");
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
    <>
      <Helmet>
        <title>
          About Punjabi Dhol Players Pune | Shubham Bhatt Team
        </title>

        <meta
          name="description"
          content="We specialize in providing professional Punjabi Dhol players in Pune for weddings, baraat processions, engagements, birthday parties, corporate events, cultural celebrations, festivals and private functions."
        />

        <link
          rel="canonical"
          href="https://www.punjabidholwala.com/about-dhol-players-pune"
        />
      </Helmet>

      <main className="about-page">
        <style>{`
          .about-page {
            --about-navy: #101d3a;
            --about-orange: #f28c28;
            --about-cream: #fffaf2;
            background: var(--about-cream);
            color: #252b38;
            min-height: 100vh;
            overflow: hidden;
          }

          .about-page * {
            box-sizing: border-box;
          }

          .about-page .fa-solid,
          .about-page .fa-brands {
            line-height: 1;
          }

          .about-page .about-reveal {
            opacity: 0;
            transform: translateY(18px);
            transition: opacity .55s ease, transform .55s ease;
          }

          .about-page .about-reveal.about-visible {
            opacity: 1;
            transform: translateY(0);
          }

          .about-hero {
            position: relative;
            z-index: 1;
            min-height: 360px;
            display: flex;
            align-items: center;
            justify-content: center;
            width: 100%;
            padding: 48px 20px;
            text-align: center;
            color: white;
            background:
              linear-gradient(
                90deg,
                rgba(8,18,39,.90),
                rgba(8,18,39,.65)
              ),
              url("/images/dhol-hero-1.jpg") center 45% / cover no-repeat;
            overflow: hidden;
          }

          .about-hero-content {
            position: relative;
            z-index: 5;
            display: block;
            width: 100%;
            max-width: 850px;
            min-width: 0;
            margin: 0 auto;
            opacity: 1;
            visibility: visible;
            animation: aboutHeroEnter .8s ease both;
          }

          @keyframes aboutHeroEnter {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .about-page .about-eyebrow {
            position: relative !important;
            z-index: 10 !important;
            display: inline-flex !important;
            align-items: center !important;
            justify-content: center !important;
            flex-wrap: wrap !important;
            width: fit-content !important;
            max-width: 100% !important;
            min-height: 36px;
            margin: 0 auto 18px !important;
            padding: 9px 17px !important;
            border: 1px solid #ffc078 !important;
            border-radius: 30px !important;
            background: rgba(242, 140, 40, 0.22) !important;
            color: #ffd19b !important;
            -webkit-text-fill-color: #ffd19b !important;
            font-family: Arial, sans-serif !important;
            font-size: 13px !important;
            font-weight: 900 !important;
            letter-spacing: 1.5px !important;
            line-height: 1.5 !important;
            text-align: center !important;
            text-transform: uppercase !important;
            white-space: normal !important;
            overflow: visible !important;
            overflow-wrap: anywhere !important;
            word-break: normal !important;
            visibility: visible !important;
            opacity: 1 !important;
            text-shadow: 0 2px 8px rgba(0,0,0,.55);
          }

          .about-eyebrow::before,
          .about-eyebrow::after {
            content: none !important;
            display: none !important;
          }

          .about-hero h1 {
            display: block;
            position: relative;
            z-index: 5;
            width: 100%;
            margin: 0;
            color: white;
            font-size: clamp(36px, 6vw, 65px);
            line-height: 1.12;
            font-weight: 900;
            letter-spacing: -2px;
            overflow-wrap: break-word;
          }

          .about-hero h1 span {
            color: var(--about-orange);
          }

          .about-hero p {
            max-width: 690px;
            margin: 13px auto 0;
            color: rgba(255,255,255,.92);
            font-size: 14px;
            line-height: 1.7;
          }

          .about-container {
            width: min(1160px, calc(100% - 40px));
            margin: 0 auto;
          }

          .about-contact-buttons {
            display: flex;
            align-items: center;
            justify-content: center;
            flex-wrap: wrap;
            gap: 11px;
            margin-top: 19px;
          }

          .about-contact-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 9px;
            min-width: 140px;
            min-height: 44px;
            padding: 11px 19px;
            border-radius: 8px;
            color: white;
            text-decoration: none;
            font-family: Arial, sans-serif;
            font-size: 14px;
            font-weight: 800;
            transition: transform .25s ease, box-shadow .25s ease;
          }

          .about-contact-btn i {
            font-size: 17px;
            animation: aboutIconBeat 2s ease-in-out infinite;
          }

          .about-contact-btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 8px 20px rgba(0,0,0,.18);
          }

          .about-call-btn {
            background: var(--about-orange);
          }

          .about-whatsapp-btn {
            background: #20a85a;
          }

          @keyframes aboutIconBeat {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.15); }
          }

          .about-section-label {
            display: inline-block;
            margin-bottom: 8px;
            color: #e77a19;
            font-size: 11px;
            font-weight: 900;
            letter-spacing: 2px;
            text-transform: uppercase;
          }

          .about-intro h2,
          .about-story h2,
          .about-services-heading h2,
          .about-why h2,
          .about-cta h2 {
            margin: 0 0 11px;
            color: var(--about-navy);
            font-size: clamp(27px, 4vw, 37px);
            line-height: 1.2;
            font-weight: 900;
            letter-spacing: -.8px;
          }

          .about-intro p,
          .about-story p {
            margin: 0 0 9px;
            color: #697080;
            font-size: 14px;
            line-height: 1.75;
          }

          .about-intro {
            display: grid;
            grid-template-columns: 1fr 1fr;
            align-items: center;
            gap: 42px;
            padding: 38px 0;
          }

          .about-image-wrap {
            position: relative;
            min-width: 0;
          }

          .about-main-image {
            display: block;
            width: 100%;
            height: 350px;
            object-fit: cover;
            border-radius: 18px;
            box-shadow: 0 12px 30px rgba(16,29,58,.12);
          }

          .about-image-accent {
            position: absolute;
            z-index: -1;
            right: -10px;
            bottom: -10px;
            width: 75%;
            height: 75%;
            border-radius: 18px;
            background: var(--about-orange);
            opacity: .22;
          }

          .about-highlight {
            margin-top: 13px;
            padding: 13px 16px;
            border-left: 4px solid var(--about-orange);
            border-radius: 0 9px 9px 0;
            background: #fff1df;
            color: var(--about-navy);
            font-size: 13px;
            line-height: 1.65;
            font-weight: 700;
          }

          .about-story {
            padding: 36px 0;
            background: white;
          }

          .about-story-inner {
            display: grid;
            grid-template-columns: 1.05fr .95fr;
            align-items: center;
            gap: 40px;
          }

          .about-story-image {
            display: block;
            width: 100%;
            height: 300px;
            object-fit: cover;
            border-radius: 17px;
          }

          .about-services {
            padding: 38px 0;
          }

          .about-services-heading {
            max-width: 720px;
            margin: 0 auto 23px;
            text-align: center;
          }

          .about-services-heading p {
            margin: 0;
            color: #747b89;
            font-size: 14px;
            line-height: 1.7;
          }

          .about-service-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 17px;
          }

          .about-service-card {
            overflow: hidden;
            border: 1px solid #f0e9df;
            border-radius: 14px;
            background: white;
            box-shadow: 0 6px 18px rgba(16,29,58,.045);
            transition: transform .3s ease, box-shadow .3s ease;
          }

          .about-service-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 13px 27px rgba(16,29,58,.11);
          }

          .about-service-image-wrap {
            position: relative;
            overflow: hidden;
          }

          .about-service-image {
            display: block;
            width: 100%;
            height: 180px;
            object-fit: cover;
            transition: transform .5s ease;
          }

          .about-service-card:hover .about-service-image {
            transform: scale(1.05);
          }

          .about-service-icon {
            position: absolute;
            right: 0;
            left: 0;
            bottom: -20px;
            display: grid;
            place-items: center;
            width: 46px;
            height: 46px;
            margin: auto;
            border: 4px solid white;
            border-radius: 13px;
            color: white;
            background: var(--about-orange);
            font-size: 17px;
            animation: aboutIconFloat 3s ease-in-out infinite;
          }

          @keyframes aboutIconFloat {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-4px); }
          }

          .about-service-content {
            padding: 27px 17px 17px;
            text-align: center;
          }

          .about-service-content h3 {
            margin: 0 0 7px;
            color: var(--about-navy);
            font-size: 16px;
            font-weight: 900;
          }

          .about-service-content p {
            margin: 0;
            color: #747b89;
            font-size: 13px;
            line-height: 1.7;
          }

          .about-why {
            position: relative;
            overflow: hidden;
            padding: 38px 0;
            color: white;
            background: var(--about-navy);
          }

          .about-why::before {
            content: "";
            position: absolute;
            top: -150px;
            right: -90px;
            width: 350px;
            height: 350px;
            border: 1px solid rgba(255,255,255,.09);
            border-radius: 50%;
            box-shadow:
              0 0 0 30px rgba(255,255,255,.025),
              0 0 0 60px rgba(255,255,255,.02);
          }

          .about-why-heading {
            position: relative;
            max-width: 650px;
            margin-bottom: 22px;
          }

          .about-why h2 {
            color: white;
          }

          .about-why-heading p {
            margin: 0;
            color: rgba(255,255,255,.7);
            font-size: 14px;
            line-height: 1.7;
          }

          .about-benefit-grid {
            position: relative;
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 14px;
          }

          .about-benefit {
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 20px 17px;
            border: 1px solid rgba(255,255,255,.12);
            border-radius: 13px;
            background: rgba(255,255,255,.055);
            text-align: center;
            transition: background .3s ease, transform .3s ease;
          }

          .about-benefit:hover {
            transform: translateY(-4px);
            background: rgba(255,255,255,.1);
          }

          .about-benefit-icon {
            display: grid;
            place-items: center;
            width: 46px;
            height: 46px;
            margin: 0 auto 12px;
            border-radius: 12px;
            color: white;
            background: var(--about-orange);
            font-size: 18px;
            animation: aboutIconFloat 3s ease-in-out infinite;
          }

          .about-benefit h3 {
            margin: 0 0 7px;
            color: white;
            font-size: 15px;
            font-weight: 800;
          }

          .about-benefit p {
            margin: 0;
            color: rgba(255,255,255,.68);
            font-size: 13px;
            line-height: 1.7;
          }

          .about-cta {
            padding: 35px 20px;
            text-align: center;
            background: #fff3e4;
          }

          .about-cta-inner {
            max-width: 760px;
            margin: 0 auto;
          }

          .about-cta-icon {
            display: grid;
            place-items: center;
            width: 54px;
            height: 54px;
            margin: 0 auto 12px;
            border-radius: 15px;
            color: white;
            background: var(--about-orange);
            font-size: 23px;
            animation: aboutDrumBeat 2s ease-in-out infinite;
          }

          @keyframes aboutDrumBeat {
            0%, 100% { transform: scale(1) rotate(0); }
            12% { transform: scale(1.08) rotate(-7deg); }
            24% { transform: scale(1.08) rotate(7deg); }
            36% { transform: scale(1) rotate(0); }
          }

          .about-cta h2 {
            margin-bottom: 10px;
          }

          .about-cta p {
            margin: 0 auto 10px;
            color: #697080;
            font-size: 14px;
            line-height: 1.75;
          }

          @media (max-width: 900px) {
            .about-intro {
              gap: 25px;
            }

            .about-service-grid,
            .about-benefit-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
            }

            .about-main-image {
              height: 320px;
            }
          }

          @media (max-width: 600px) {
            .about-page .about-hero {
              box-sizing: border-box !important;
              padding-top: 65px !important;
              padding-bottom: 35px !important;
              overflow: visible !important;
            }

            .about-page .about-hero-content {
              position: relative !important;
              top: auto !important;
              transform: none !important;
              margin-top: 0 !important;
              padding-top: 15px !important;
              opacity: 1 !important;
              visibility: visible !important;
            }

            .about-page .about-eyebrow {
              position: relative !important;
              top: auto !important;
              transform: none !important;
              display: inline-flex !important;
              margin: 0 auto 16px !important;
              max-width: 100% !important;
              line-height: 1.5 !important;
              opacity: 1 !important;
              visibility: visible !important;
              z-index: 20 !important;
            }
          }

          @media (max-width: 650px) {
            .about-hero {
              min-height: 320px;
              padding: 38px 14px;
              background-position: center center;
            }

            .about-hero-content {
              position: relative;
              z-index: 5;
              width: 100%;
              max-width: 100%;
              opacity: 1;
              visibility: visible;
            }

            .about-page .about-eyebrow {
              display: inline-flex !important;
              align-items: center !important;
              justify-content: center !important;
              flex-wrap: wrap !important;
              width: fit-content !important;
              max-width: 100% !important;
              min-height: 36px;
              margin: 0 auto 15px !important;
              padding: 9px 13px !important;
              border: 1px solid #ffc078 !important;
              border-radius: 30px !important;
              background: rgba(242, 140, 40, 0.25) !important;
              color: #ffd19b !important;
              -webkit-text-fill-color: #ffd19b !important;
              font-size: 11px !important;
              font-weight: 900 !important;
              letter-spacing: 1px !important;
              line-height: 1.5 !important;
              text-align: center !important;
              white-space: normal !important;
              overflow: visible !important;
              visibility: visible !important;
              opacity: 1 !important;
            }

            .about-hero h1 {
              font-size: clamp(32px, 8.5vw, 43px);
              letter-spacing: -1px;
            }

            .about-hero p {
              max-width: 450px;
              font-size: 13px;
              line-height: 1.65;
            }

            .about-container {
              width: calc(100% - 30px);
            }

            .about-intro,
            .about-story-inner {
              grid-template-columns: 1fr;
              gap: 20px;
            }

            .about-intro {
              padding: 28px 0;
            }

            .about-story {
              padding: 28px 0;
            }

            .about-main-image {
              height: 260px;
            }

            .about-story-image {
              height: 245px;
            }

            .about-services,
            .about-why {
              padding: 30px 0;
            }

            .about-services-heading {
              margin-bottom: 18px;
            }

            .about-service-grid,
            .about-benefit-grid {
              grid-template-columns: 1fr;
              gap: 13px;
            }

            .about-service-image {
              height: 200px;
            }

            .about-service-content {
              padding: 26px 16px 16px;
            }

            .about-benefit {
              padding: 18px 15px;
            }

            .about-cta {
              padding: 30px 16px;
            }

            .about-contact-buttons {
              gap: 9px;
            }

            .about-contact-btn {
              min-width: 130px;
              min-height: 42px;
              padding: 10px 14px;
              font-size: 13px;
            }
          }

          @media (max-width: 380px) {
            .about-hero {
              padding-right: 12px;
              padding-left: 12px;
            }

            .about-page .about-eyebrow {
              font-size: 10px !important;
              letter-spacing: .8px !important;
            }

            .about-hero h1 {
              font-size: 32px;
            }

            .about-contact-btn {
              min-width: 120px;
              padding: 9px 11px;
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .about-page *,
            .about-page *::before,
            .about-page *::after {
              animation: none !important;
              transition: none !important;
            }

            .about-page .about-reveal {
              opacity: 1;
              transform: none;
            }
          }
        `}</style>

        {/* HERO */}
        <section className="about-hero">
          <div className="about-hero-content">
            <div className="about-eyebrow">
              The Spirit of Punjabi Celebration
            </div>

            <h1>
              About <span>Punjabi Dhol</span>
            </h1>

            <p>
              Bringing the vibrant spirit of Punjab to every celebration
              with powerful dhol beats, traditional rhythms and
              unforgettable musical experiences in Pune.
            </p>

            <ContactButtons />
          </div>
        </section>

        {/* ABOUT INTRODUCTION */}
        <section className="about-container">
          <div className="about-intro">
            <div className="about-image-wrap about-reveal">
              <ImageWithFallback
                src="/images/about-dhol.jpg"
                fallback="https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1000&q=85"
                alt="Punjabi dhol performance"
                className="about-main-image"
              />
              <div className="about-image-accent" />
            </div>

            <div className="about-reveal">
              <span className="about-section-label">Who We Are</span>
              <h2>Bringing the Energy of Punjab to Pune</h2>

              <p>
                Welcome to <strong>Punjabi Dhol</strong>, your destination
                for energetic, traditional and professional Punjabi Dhol
                performances in Pune. We bring the vibrant spirit of Punjab
                to every celebration with powerful dhol beats, exciting
                Bhangra rhythms and unforgettable musical experiences.
              </p>

              <p>
                We specialize in providing professional Punjabi Dhol players
                in Pune for weddings, baraat processions, engagements,
                birthday parties, corporate events, cultural celebrations,
                festivals and private functions.
              </p>

              <p>
                Our aim is to make every occasion more joyful and memorable
                with the energetic sounds of traditional Punjabi Dhol.
              </p>

              <div className="about-highlight">
                Punjabi Dhol – Bringing Punjabi Beats, Energy and Celebration
                to Every Occasion!
              </div>
            </div>
          </div>
        </section>

        {/* OUR STORY */}
        <section className="about-story">
          <div className="about-container about-story-inner">
            <div className="about-story-content about-reveal">
              <span className="about-section-label">Our Passion</span>
              <h2>Bringing the Spirit of Punjab to Every Celebration</h2>

              <p>
                Punjabi Dhol is more than just music – it represents
                happiness, culture, celebration and togetherness. Our
                talented dhol players create an exciting atmosphere that
                encourages everyone to dance, celebrate and enjoy every
                moment.
              </p>

              <p>
                Whether you are planning a grand wedding baraat, a
                traditional Punjabi celebration or a corporate event, we
                deliver engaging dhol performances that add energy and
                excitement to your special occasion.
              </p>
            </div>

            <div className="about-reveal">
              <ImageWithFallback
                src="/images/about-event.jpg"
                fallback="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=85"
                alt="Celebration and live event"
                className="about-story-image"
              />
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="about-services">
          <div className="about-container">
            <div className="about-services-heading about-reveal">
              <span className="about-section-label">What We Offer</span>
              <h2>Our Dhol Services</h2>
              <p>
                From wedding baraats to private celebrations, we offer
                professional Punjabi Dhol performances for different
                occasions and events.
              </p>
            </div>

            <div className="about-service-grid">
              {services.map((service) => (
                <article
                  className="about-service-card about-reveal"
                  key={service.title}
                >
                  <div className="about-service-image-wrap">
                    <ImageWithFallback
                      src={service.image}
                      fallback={service.fallback}
                      alt={service.title}
                      className="about-service-image"
                    />

                    <div className="about-service-icon">
                      <i className={service.icon} aria-hidden="true" />
                    </div>
                  </div>

                  <div className="about-service-content">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="about-why">
          <div className="about-container">
            <div className="about-why-heading about-reveal">
              <span className="about-section-label">
                The Punjabi Dhol Difference
              </span>
              <h2>Why Choose Punjabi Dhol?</h2>
              <p>
                We focus on making every celebration lively, enjoyable
                and memorable with energetic traditional Punjabi music.
              </p>
            </div>

            <div className="about-benefit-grid">
              {benefits.map((benefit) => (
                <div
                  className="about-benefit about-reveal"
                  key={benefit.title}
                >
                  <div className="about-benefit-icon">
                    <i className={benefit.icon} aria-hidden="true" />
                  </div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BOOKING CTA */}
        <section className="about-cta">
          <div className="about-cta-inner about-reveal">
            <div className="about-cta-icon">
              <i className="fa-solid fa-drum" aria-hidden="true" />
            </div>

            <span className="about-section-label">
              Make Your Event Special
            </span>

            <h2>Book the Best Punjabi Dhol Players in Pune</h2>

            <p>
              Looking for experienced and energetic Punjabi Dhol players
              in Pune? From wedding baraat entries to grand celebrations
              and corporate functions, we bring the authentic Punjabi
              festive atmosphere to your event.
            </p>

            <p>
              Contact us today to book Punjabi Dhol players for your
              upcoming event and make your celebration truly unforgettable!
            </p>

            <ContactButtons />
          </div>
        </section>
      </main>
    </>
  );
}
