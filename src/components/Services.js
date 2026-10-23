import React, { useState } from "react";

const PHONE = "9767881122";
const WHATSAPP = "919767881122";
const EMAIL = "shubhambhatt900@gmail.com";

const Icon = ({ name, size = 22 }) => {
  const icons = {
    drum: (
      <>
        <ellipse cx="12" cy="6" rx="7.5" ry="3.5" />
        <path d="M4.5 6v12c0 2 3.4 3.5 7.5 3.5s7.5-1.5 7.5-3.5V6" />
        <path d="M5 7l14 11M19 7 5 18" />
      </>
    ),
    music: (
      <>
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </>
    ),
    heart: (
      <path d="M20.8 8.8c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.8 4.8 0 0 1 12 6.3a4.8 4.8 0 0 1 8.8 2.5Z" />
    ),
    people: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20v-1.5A5.5 5.5 0 0 1 8.5 13h1A5.5 5.5 0 0 1 15 18.5V20" />
        <path d="M16 5.5a3 3 0 0 1 0 5.8M18 14a4.5 4.5 0 0 1 3 4.3V20" />
      </>
    ),
    crown: (
      <>
        <path d="m2.5 7 5 4 4.5-7 4.5 7 5-4-2 12H4.5L2.5 7Z" />
        <path d="M5 22h14" />
      </>
    ),
    horse: (
      <>
        <path d="M4 20V9l4-5 5 2 3-1 4 4-2 5-4 1-2 5" />
        <path d="m8 4 1 5 5 2M16 6l2-3M6 14l-3 2" />
      </>
    ),
    car: (
      <>
        <path d="m5 11 2-5h10l2 5 2 2v5h-2v2h-3v-2H8v2H5v-2H3v-5l2-2Z" />
        <path d="M5 11h14M6 15h2m8 0h2" />
      </>
    ),
    star: (
      <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z" />
    ),
    shield: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="m8.5 12 2.2 2.2 4.8-5" />
      </>
    ),
    wallet: (
      <>
        <rect x="3" y="5" width="18" height="15" rx="2" />
        <path d="M3 8h18M16 14h5" />
        <circle cx="16" cy="14" r=".5" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3.5 2" />
      </>
    ),
    phone: (
      <path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 3a15 15 0 0 1-6-6l3-2-2-5Z" />
    ),
    whatsapp: (
      <>
        <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.6A8.5 8.5 0 1 1 20.5 11.5Z" />
        <path d="M8 8.2c.5 3 2.7 5.2 5.7 5.8l1.2-1.3 2 .9c-.3 1.6-1.4 2.2-2.7 2-3.8-.7-6.9-3.8-7.5-7.1-.2-1.2.5-2.3 2-2.6l1 2Z" />
      </>
    ),
    envelope: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18M8 14l2 2 5-4" />
      </>
    ),
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      style={{ flexShrink: 0, display: "inline-block" }}
    >
      {icons[name] || icons.star}
    </svg>
  );
};

const services = [
  {
    title: "Dhol Player",
    icon: "drum",
    image: "/images/dhol-hero-3.jpg",
    fallback:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=85",
    description:
      "Bring your celebration to life with powerful live dhol beats, authentic Punjabi rhythms and energetic professional performers. Our dhol players create an exciting atmosphere for weddings, birthday parties, family gatherings, grand entrances and festive occasions. From traditional beats to high-energy baraat performances, we help make every moment memorable.",
    tag: "Live Entertainment",
  },
  {
    title: "Punjabi Dhol",
    icon: "music",
    image: "/images/gallery-9.jpg",
    fallback:
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=85",
    description:
      "Experience the vibrant spirit and cultural richness of Punjab with traditional Punjabi dhol performances. Our energetic beats bring people together, encourage guests to dance and add excitement to every celebration. Ideal for cultural functions, festivals, wedding processions, family events and special occasions where authentic Punjabi entertainment makes all the difference.",
    tag: "Traditional Beats",
  },
  {
    title: "Wedding Dhol Player",
    icon: "heart",
    image: "/images/dhol-hero-2.jpg",
    fallback:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85",
    description:
      "Make your big day truly unforgettable with energetic wedding dhol performances tailored to your celebration. Welcome the groom and bride with powerful traditional beats, create a lively atmosphere during the baraat and add excitement to important wedding moments. Our performances bring together music, celebration and Punjabi tradition to make your wedding memories even more special.",
    tag: "Wedding Special",
  },
  {
    title: "Punjabi Bhangra Dance",
    icon: "people",
    image: "/images/dance.jpg",
    fallback:
      "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?auto=format&fit=crop&w=900&q=85",
    description:
      "Fill your event with colour, rhythm and the infectious energy of traditional Punjabi Bhangra. Our lively dance performances add entertainment and cultural charm to weddings, sangeet ceremonies, receptions, corporate celebrations and festive gatherings. Create a vibrant atmosphere for your guests with energetic moves, traditional music and a performance that celebrates the joy of Punjab.",
    tag: "High-Energy Performance",
  },
  {
    title: "Safa Pagdi Services",
    icon: "crown",
    image: "/images/pagdi.jpg",
    fallback:
      "https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=900&q=85",
    description:
      "Add a royal traditional touch to your wedding with elegant safa and pagdi styling for the groom, family members and wedding guests. A beautifully styled turban enhances your wedding attire and creates a coordinated, festive look for ceremonies and photographs. Make your special occasion more graceful with traditional styling that reflects culture, pride and celebration.",
    tag: "Royal Tradition",
  },
  {
    title: "Ghodi Baggi Services",
    icon: "horse",
    image: "/images/ghodi-baggi1.jpg",
    fallback:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85",
    description:
      "Create a grand and traditional groom's entrance with our ghodi and baggi services for wedding baraats. Add royal charm to the procession and make the groom's arrival a memorable highlight of the celebration. Whether you are planning a classic traditional wedding or a grand baraat, we help you arrange an entrance that complements your special day.",
    tag: "Grand Baraat Entry",
  },
  {
    title: "Vintage Car on Rent",
    icon: "car",
    image: "/images/vintage-car.jpg",
    fallback:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85",
    description:
      "Make a stylish statement with a vintage car rental for weddings, groom entries, pre-wedding photography and special occasions. A classic automobile adds timeless elegance, sophistication and a distinctive visual appeal to your celebration. Whether you want a memorable arrival or beautiful photographs, a vintage-inspired car can make your event feel even more extraordinary.",
    tag: "Classic Elegance",
  },
];

const benefits = [
  {
    icon: "star",
    title: "Experienced Team",
    description:
      "Skilled performers who understand the rhythm and spirit of every celebration.",
  },
  {
    icon: "shield",
    title: "Professional Service",
    description:
      "Friendly coordination, professional presentation and attention to detail.",
  },
  {
    icon: "wallet",
    title: "Competitive Pricing",
    description:
      "Flexible service options tailored to your event and requirements.",
  },
  {
    icon: "clock",
    title: "Punctual Delivery",
    description:
      "Careful event coordination to help your celebration run smoothly.",
  },
];

function ServiceImage({ service }) {
  const [src, setSrc] = useState(service.image);

  return (
    <img
      src={src}
      alt={service.title}
      loading="lazy"
      onError={() => {
        if (src !== service.fallback) {
          setSrc(service.fallback);
        } else {
          setSrc(
            "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=85"
          );
        }
      }}
    />
  );
}

export default function Services() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    message: "",
  });

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleEnquiry = (event) => {
    event.preventDefault();

    const message = [
      "Hello Punjabi Dholwala!",
      "",
      "I would like to enquire about your services.",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Service: ${form.service || "Not selected"}`,
      `Event date: ${form.date || "Not decided"}`,
      `Requirements: ${form.message || "Please share the details."}`,
    ].join("\n");

    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const quickCall = `tel:+${PHONE}`;

  return (
    <main className="pw-services">
      <style>{`
        .pw-services {
          --pw-navy: #092f60;
          --pw-navy-deep: #062448;
          --pw-orange: #f47708;
          --pw-orange-light: #ff9a27;
          --pw-cream: #fffaf1;
          --pw-text: #25334a;
          --pw-muted: #687387;
          color: var(--pw-text);
          background: var(--pw-cream);
          font-family: inherit;
          overflow: hidden;
        }

        .pw-services *,
        .pw-services *::before,
        .pw-services *::after {
          box-sizing: border-box;
        }

        .pw-services a {
          text-decoration: none;
        }

        .pw-services button,
        .pw-services input,
        .pw-services select,
        .pw-services textarea {
          font: inherit;
        }

        .pw-services .pw-container {
          width: min(1200px, calc(100% - 48px));
          margin-inline: auto;
        }

        .pw-services .pw-hero {
          position: relative;
          padding: 94px 0 82px;
          isolation: isolate;
          background:
            radial-gradient(ellipse at 85% 20%, rgba(244,119,8,.13), transparent 38%),
            radial-gradient(ellipse at 5% 90%, rgba(9,47,96,.09), transparent 38%),
            linear-gradient(135deg, #fffdf8, #fff5e5);
          border-bottom: 1px solid rgba(9,47,96,.08);
        }

        .pw-services .pw-hero::before,
        .pw-services .pw-hero::after {
          position: absolute;
          z-index: -1;
          pointer-events: none;
          color: rgba(244,119,8,.15);
          font-weight: 900;
        }

        .pw-services .pw-hero::before {
          content: "♫";
          font-size: 180px;
          right: 4%;
          top: 14%;
          animation: pw-float 6s ease-in-out infinite;
        }

        .pw-services .pw-hero::after {
          content: "🥁";
          font-size: 100px;
          left: 3%;
          bottom: 8%;
          animation: pw-float 7s ease-in-out infinite reverse;
        }

        .pw-services .pw-hero-content {
          max-width: 850px;
          margin: auto;
          text-align: center;
          animation: pw-enter .8s ease both;
        }

        .pw-services .pw-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          color: var(--pw-orange);
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 3px;
          text-transform: uppercase;
        }

        .pw-services .pw-eyebrow::before,
        .pw-services .pw-eyebrow::after {
          content: "✦";
          font-size: 13px;
        }

        .pw-services .pw-hero h1 {
          margin: 22px 0 18px;
          color: var(--pw-navy);
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(42px, 6vw, 76px);
          font-weight: 800;
          letter-spacing: -2.2px;
          line-height: 1.04;
        }

        .pw-services .pw-hero h1 span {
          display: block;
          color: var(--pw-orange);
        }

        .pw-services .pw-hero p {
          max-width: 670px;
          margin: 0 auto;
          color: #526078;
          font-size: 18px;
          line-height: 1.85;
        }

        .pw-services .pw-hero-actions {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 15px;
          margin-top: 32px;
        }

        .pw-services .pw-button {
          display: inline-flex;
          min-height: 52px;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 14px 25px;
          border: 1px solid transparent;
          border-radius: 999px;
          font-size: 15px;
          font-weight: 800;
          cursor: pointer;
          transition: transform .25s ease, box-shadow .25s ease, background .25s ease;
        }

        .pw-services .pw-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 25px rgba(9,47,96,.15);
        }

        .pw-services .pw-button-primary {
          color: #fff;
          background: linear-gradient(135deg, var(--pw-orange), #ff920b);
          box-shadow: 0 8px 22px rgba(244,119,8,.2);
        }

        .pw-services .pw-button-outline {
          color: var(--pw-navy);
          border-color: rgba(9,47,96,.3);
          background: rgba(255,255,255,.7);
        }

        .pw-services .pw-section {
          padding: 84px 0;
        }

        .pw-services .pw-section-heading {
          max-width: 760px;
          margin: 0 auto 42px;
          text-align: center;
        }

        .pw-services .pw-section-heading h2 {
          margin: 14px 0;
          color: var(--pw-navy);
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(32px, 4vw, 46px);
          line-height: 1.15;
          letter-spacing: -.8px;
        }

        .pw-services .pw-section-heading p {
          margin: 0;
          color: var(--pw-muted);
          font-size: 16px;
          line-height: 1.8;
        }

        .pw-services .pw-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 26px;
        }

        .pw-services .pw-card {
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          min-width: 0;
          border: 1px solid rgba(9,47,96,.09);
          border-radius: 22px;
          background: #fff;
          box-shadow: 0 8px 28px rgba(9,47,96,.055);
          animation: pw-enter .7s ease both;
          transition: transform .35s ease, box-shadow .35s ease, border-color .35s ease;
        }

        .pw-services .pw-card:hover {
          transform: translateY(-9px);
          border-color: rgba(244,119,8,.4);
          box-shadow: 0 22px 48px rgba(9,47,96,.13);
        }

        .pw-services .pw-card-image {
          position: relative;
          height: 235px;
          overflow: hidden;
          background: #eee5d6;
        }

        .pw-services .pw-card-image::after {
          position: absolute;
          inset: 40% 0 0;
          content: "";
          pointer-events: none;
          background: linear-gradient(transparent, rgba(6,36,72,.2));
        }

        .pw-services .pw-card-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .7s cubic-bezier(.2,.7,.2,1);
        }

        .pw-services .pw-card:hover .pw-card-image img {
          transform: scale(1.08);
        }

        .pw-services .pw-card-icon {
          position: absolute;
          z-index: 1;
          right: 19px;
          bottom: -24px;
          display: grid;
          width: 54px;
          height: 54px;
          place-items: center;
          color: #fff;
          background: linear-gradient(135deg, var(--pw-orange), #ff9c28);
          border: 4px solid #fff;
          border-radius: 17px;
          box-shadow: 0 5px 15px rgba(244,119,8,.25);
          transition: transform .35s ease;
        }

        .pw-services .pw-card:hover .pw-card-icon {
          transform: rotate(-8deg) scale(1.08);
        }

        .pw-services .pw-card-body {
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 27px 23px 23px;
        }

        .pw-services .pw-tag {
          align-self: flex-start;
          margin-bottom: 12px;
          padding: 7px 11px;
          border-radius: 999px;
          color: #a74b00;
          background: #fff1df;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: .7px;
          text-transform: uppercase;
        }

        .pw-services .pw-card h3 {
          margin: 0 0 12px;
          color: var(--pw-navy);
          font-family: Georgia, "Times New Roman", serif;
          font-size: 24px;
          line-height: 1.25;
        }

        .pw-services .pw-card-body > p {
          flex: 1;
          margin: 0 0 23px;
          color: var(--pw-muted);
          font-size: 15px;
          line-height: 1.8;
        }

        .pw-services .pw-card-actions {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }

        .pw-services .pw-card-actions a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 46px;
          padding: 10px 12px;
          border-radius: 11px;
          font-size: 14px;
          font-weight: 800;
          transition: transform .2s ease, filter .2s ease;
        }

        .pw-services .pw-card-actions a:hover {
          transform: translateY(-2px);
          filter: brightness(1.06);
        }

        .pw-services .pw-call {
          color: var(--pw-navy);
          background: #edf3fb;
        }

        .pw-services .pw-whatsapp {
          color: #fff;
          background: #168b55;
        }

        .pw-services .pw-benefits {
          background: #fff;
          border-block: 1px solid rgba(9,47,96,.07);
        }

        .pw-services .pw-benefit-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
        }

        .pw-services .pw-benefit {
          padding: 28px 20px;
          border: 1px solid #f0e7da;
          border-radius: 18px;
          background: linear-gradient(145deg, #fffdf9, #fff8ee);
          transition: transform .3s ease, box-shadow .3s ease;
        }

        .pw-services .pw-benefit:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 30px rgba(9,47,96,.08);
        }

        .pw-services .pw-benefit-icon {
          display: grid;
          width: 52px;
          height: 52px;
          margin-bottom: 18px;
          place-items: center;
          color: var(--pw-orange);
          background: #fff0dc;
          border-radius: 16px;
        }

        .pw-services .pw-benefit h3 {
          margin: 0 0 10px;
          color: var(--pw-navy);
          font-size: 19px;
        }

        .pw-services .pw-benefit p {
          margin: 0;
          color: var(--pw-muted);
          font-size: 14px;
          line-height: 1.8;
        }

        .pw-services .pw-enquiry {
          position: relative;
          padding: 78px 0;
          color: #fff;
          background:
            radial-gradient(ellipse at 95% 5%, rgba(255,154,39,.22), transparent 36%),
            linear-gradient(135deg, var(--pw-navy-deep), var(--pw-navy));
        }

        .pw-services .pw-enquiry-layout {
          display: grid;
          grid-template-columns: .9fr 1.1fr;
          align-items: center;
          gap: 55px;
        }

        .pw-services .pw-enquiry-copy h2 {
          margin: 18px 0;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(34px, 4vw, 48px);
          line-height: 1.13;
        }

        .pw-services .pw-enquiry-copy p {
          color: rgba(255,255,255,.78);
          font-size: 16px;
          line-height: 1.9;
        }

        .pw-services .pw-contact-line {
          display: flex;
          flex-wrap: wrap;
          gap: 18px;
          margin-top: 25px;
        }

        .pw-services .pw-contact-line a {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #fff;
          font-weight: 700;
        }

        .pw-services .pw-form {
          padding: 30px;
          border: 1px solid rgba(255,255,255,.18);
          border-radius: 24px;
          background: rgba(255,255,255,.08);
          backdrop-filter: blur(12px);
          box-shadow: 0 20px 55px rgba(0,0,0,.15);
        }

        .pw-services .pw-form h3 {
          display: flex;
          align-items: center;
          gap: 10px;
          margin: 0 0 22px;
          color: #fff;
          font-size: 25px;
        }

        .pw-services .pw-form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .pw-services .pw-field {
          display: flex;
          flex-direction: column;
          gap: 8px;
          min-width: 0;
        }

        .pw-services .pw-field-full {
          grid-column: 1 / -1;
        }

        .pw-services .pw-field label {
          color: rgba(255,255,255,.9);
          font-size: 13px;
          font-weight: 700;
        }

        .pw-services .pw-field input,
        .pw-services .pw-field select,
        .pw-services .pw-field textarea {
          width: 100%;
          min-height: 48px;
          padding: 12px 14px;
          color: #17283f;
          background: #fff;
          border: 1px solid rgba(255,255,255,.4);
          border-radius: 10px;
          outline: none;
          transition: border-color .2s ease, box-shadow .2s ease;
        }

        .pw-services .pw-field textarea {
          min-height: 95px;
          resize: vertical;
        }

        .pw-services .pw-field input:focus,
        .pw-services .pw-field select:focus,
        .pw-services .pw-field textarea:focus {
          border-color: var(--pw-orange-light);
          box-shadow: 0 0 0 3px rgba(255,154,39,.2);
        }

        .pw-services .pw-form-submit {
          width: 100%;
          margin-top: 20px;
          border: 0;
        }

        .pw-services .pw-final-cta {
          padding: 62px 0;
          background: linear-gradient(110deg, #fff1dc, #fffaf2);
          text-align: center;
        }

        .pw-services .pw-final-cta h2 {
          margin: 0 0 14px;
          color: var(--pw-navy);
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(29px, 4vw, 42px);
        }

        .pw-services .pw-final-cta p {
          max-width: 700px;
          margin: 0 auto 24px;
          color: var(--pw-muted);
          font-size: 16px;
          line-height: 1.8;
        }

        @keyframes pw-enter {
          from {
            opacity: 0;
            transform: translateY(22px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pw-float {
          0%, 100% {
            transform: translateY(0) rotate(-10deg);
          }
          50% {
            transform: translateY(-15px) rotate(5deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .pw-services *,
          .pw-services *::before,
          .pw-services *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
            transition-duration: .01ms !important;
          }
        }

        @media (max-width: 980px) {
          .pw-services .pw-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .pw-services .pw-benefit-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .pw-services .pw-enquiry-layout {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .pw-services .pw-enquiry-copy {
            text-align: center;
          }

          .pw-services .pw-contact-line {
            justify-content: center;
          }
        }

        @media (max-width: 600px) {
          .pw-services .pw-container {
            width: min(calc(100% - 30px), 480px);
          }

          .pw-services .pw-hero {
            padding: 68px 0 58px;
          }

          .pw-services .pw-hero::before {
            right: -35px;
            top: 6%;
            font-size: 100px;
          }

          .pw-services .pw-hero::after {
            left: -20px;
            font-size: 70px;
          }

          .pw-services .pw-eyebrow {
            font-size: 10px;
            letter-spacing: 2px;
            gap: 7px;
          }

          .pw-services .pw-hero h1 {
            font-size: clamp(39px, 11vw, 55px);
            letter-spacing: -1.4px;
          }

          .pw-services .pw-hero p {
            font-size: 15px;
            line-height: 1.8;
          }

          .pw-services .pw-hero-actions {
            gap: 10px;
          }

          .pw-services .pw-button {
            min-height: 48px;
            padding: 12px 18px;
            font-size: 13px;
          }

          .pw-services .pw-section {
            padding: 58px 0;
          }

          .pw-services .pw-section-heading {
            margin-bottom: 28px;
          }

          .pw-services .pw-section-heading h2 {
            font-size: 32px;
          }

          .pw-services .pw-section-heading p {
            font-size: 14px;
          }

          .pw-services .pw-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .pw-services .pw-card-image {
            height: 230px;
          }

          .pw-services .pw-card-body {
            padding: 25px 19px 19px;
          }

          .pw-services .pw-card h3 {
            font-size: 23px;
          }

          .pw-services .pw-card-body > p {
            font-size: 14px;
          }

          .pw-services .pw-benefit-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
          }

          .pw-services .pw-benefit {
            padding: 20px 14px;
          }

          .pw-services .pw-benefit h3 {
            font-size: 16px;
          }

          .pw-services .pw-benefit p {
            font-size: 13px;
          }

          .pw-services .pw-benefit-icon {
            width: 44px;
            height: 44px;
          }

          .pw-services .pw-enquiry {
            padding: 58px 0;
          }

          .pw-services .pw-enquiry-copy h2 {
            font-size: 35px;
          }

          .pw-services .pw-enquiry-copy p {
            font-size: 14px;
          }

          .pw-services .pw-form {
            padding: 22px 17px;
            border-radius: 18px;
          }

          .pw-services .pw-form-grid {
            grid-template-columns: 1fr;
            gap: 14px;
          }

          .pw-services .pw-field-full {
            grid-column: auto;
          }

          .pw-services .pw-final-cta {
            padding: 48px 0;
          }
        }
      `}</style>

      <section className="pw-hero">
        <div className="pw-container pw-hero-content">
          <span className="pw-eyebrow">
            Tradition · Energy · Celebration
          </span>

          <h1>
            Our Services,
            <span>Your Celebration.</span>
          </h1>

          <p>
            From powerful Punjabi dhol beats to royal wedding entrances,
            discover entertainment and celebration services that make your
            special moments unforgettable.
          </p>

          <div className="pw-hero-actions">
            <a className="pw-button pw-button-primary" href="#pw-service-list">
              <Icon name="drum" />
              Explore Our Services
            </a>

            <a className="pw-button pw-button-outline" href="#pw-enquiry">
              <Icon name="whatsapp" />
              Quick Enquiry
            </a>
          </div>
        </div>
      </section>

      <section className="pw-section" id="pw-service-list">
        <div className="pw-container">
          <div className="pw-section-heading">
            <span className="pw-eyebrow">What We Offer</span>
            <h2>Our Complete Services</h2>
            <p>
              Comprehensive wedding and celebration solutions, brought
              together with tradition, professional service and Punjabi
              energy.
            </p>
          </div>

          <div className="pw-grid">
            {services.map((service, index) => (
              <article
                className="pw-card"
                key={service.title}
                style={{ animationDelay: `${index * 90}ms` }}
              >
                <div className="pw-card-image">
                  <ServiceImage service={service} />

                  <span className="pw-card-icon">
                    <Icon name={service.icon} size={24} />
                  </span>
                </div>

                <div className="pw-card-body">
                  <span className="pw-tag">{service.tag}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <div className="pw-card-actions">
                    <a className="pw-call" href={quickCall}>
                      <Icon name="phone" size={18} />
                      Call Us
                    </a>

                    <a
                      className="pw-whatsapp"
                      href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
                        `Hello Punjabi Dholwala! I am interested in your ${service.title} service. Please share availability and pricing.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Icon name="whatsapp" size={18} />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pw-section pw-benefits">
        <div className="pw-container">
          <div className="pw-section-heading">
            <span className="pw-eyebrow">
              The Punjabi Dholwala Difference
            </span>
            <h2>Why Choose Us?</h2>
            <p>
              We combine traditional celebration culture with reliable
              coordination and a professional approach.
            </p>
          </div>

          <div className="pw-benefit-grid">
            {benefits.map((benefit, index) => (
              <article
                className="pw-benefit"
                key={benefit.title}
                style={{
                  animation: `pw-enter .6s ease ${index * 100}ms both`,
                }}
              >
                <div className="pw-benefit-icon">
                  <Icon name={benefit.icon} size={24} />
                </div>

                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pw-enquiry" id="pw-enquiry">
        <div className="pw-container pw-enquiry-layout">
          <div className="pw-enquiry-copy">
            <span className="pw-eyebrow">Let's Plan Your Event</span>

            <h2>Make Your Celebration Unforgettable.</h2>

            <p>
              Tell us about your upcoming wedding, baraat or special event.
              Send your enquiry directly through WhatsApp and discuss the
              arrangements with our team.
            </p>

            <div className="pw-contact-line">
              <a href={quickCall}>
                <Icon name="phone" />
                +91 97678 81122
              </a>

              <a href={`mailto:${EMAIL}`} aria-label={`Email ${EMAIL}`}>
                <Icon name="envelope" />
                Email Us
              </a>
            </div>
          </div>

          <form className="pw-form" onSubmit={handleEnquiry}>
            <h3>
              <Icon name="calendar" />
              Quick Enquiry
            </h3>

            <div className="pw-form-grid">
              <div className="pw-field">
                <label htmlFor="pw-name">Your Name *</label>
                <input
                  id="pw-name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                />
              </div>

              <div className="pw-field">
                <label htmlFor="pw-phone">Phone Number *</label>
                <input
                  id="pw-phone"
                  name="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={form.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                  pattern="[0-9+() -]{8,20}"
                  required
                />
              </div>

              <div className="pw-field pw-field-full">
                <label htmlFor="pw-service">Select a Service *</label>
                <select
                  id="pw-service"
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  required
                >
                  <option value="">Choose your service</option>

                  {services.map((service) => (
                    <option key={service.title} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="pw-field pw-field-full">
                <label htmlFor="pw-date">Event Date</label>
                <input
                  id="pw-date"
                  name="date"
                  type="date"
                  value={form.date}
                  onChange={handleChange}
                />
              </div>

              <div className="pw-field pw-field-full">
                <label htmlFor="pw-message">
                  Additional Requirements
                </label>
                <textarea
                  id="pw-message"
                  name="message"
                  placeholder="Tell us about your event, venue or requirements..."
                  value={form.message}
                  onChange={handleChange}
                />
              </div>
            </div>

            <button
              className="pw-button pw-button-primary pw-form-submit"
              type="submit"
            >
              <Icon name="whatsapp" />
              Send Enquiry on WhatsApp
              <Icon name="arrow" />
            </button>
          </form>
        </div>
      </section>

      <section className="pw-final-cta">
        <div className="pw-container">
          <h2>Ready to Make Your Celebration Memorable?</h2>

          <p>
            Contact us today to discuss your requirements and get a
            personalized quote for your special occasion.
          </p>

          <a className="pw-button pw-button-primary" href={quickCall}>
            <Icon name="phone" />
            Call Now
          </a>{" "}

          <a
            className="pw-button pw-button-outline"
            href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
              "Hello Punjabi Dholwala! I would like to enquire about your services."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="whatsapp" />
            Contact on WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}