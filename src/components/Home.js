import React, { useState, useEffect, useCallback } from "react";
import {
  FaDrum, FaPhoneAlt, FaWhatsapp, FaArrowRight,
  FaChevronLeft, FaChevronRight, FaTimes, FaStar,
  FaBullseye, FaCoins, FaClock, FaMusic, FaRing,
  FaUsers, FaCar, FaHorse, FaCheckCircle, FaCalendarCheck
} from "react-icons/fa";

const PHONE = "+919767881122";
const WHATSAPP = "919767881122";

const waLink = (message = "Hello! I want to book Punjabi Dholwala services.") =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

const callLink = `tel:${PHONE}`;

const fallbackImage =
  "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1600&q=85";

function SmartImage({ local, remote, alt = "", ...props }) {
  const [source, setSource] = useState(local || remote || fallbackImage);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    setSource(local || remote || fallbackImage);
    setStage(0);
  }, [local, remote]);

  const handleError = () => {
    if (stage === 0 && remote && source !== remote) {
      setStage(1);
      setSource(remote);
    } else {
      setStage(2);
      setSource(fallbackImage);
    }
  };

  return (
    <img
      src={source}
      alt={alt}
      loading="lazy"
      onError={handleError}
      {...props}
    />
  );
}

const heroSlides = [
  {
    eyebrow: "TRADITION • ENERGY • CELEBRATION",
    title: "Bring the Beat.",
    highlight: "Feel the Punjab.",
    description:
      "Powerful Punjabi dhol performances that turn weddings, baraats and special occasions into unforgettable celebrations.",
    local: "/images/dhol-hero-1.jpg",
    remote:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=2000&q=90",
  },
  {
    eyebrow: "EVERY BEAT TELLS A STORY",
    title: "Make Every",
    highlight: "Moment Royal.",
    description:
      "From grand wedding entries to vibrant celebrations, bring authentic Punjabi rhythm to your special day.",
    local: "/images/dhol-hero-2.jpg",
    remote:
      "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=2000&q=90",
  },
  {
    eyebrow: "THE SOUND OF CELEBRATION",
    title: "Feel the Rhythm.",
    highlight: "Own the Moment.",
    description:
      "Professional performers, energetic beats and a celebration atmosphere your guests will remember.",
    local: "/images/dhol-hero-3.jpg",
    remote:
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=2000&q=90",
  },
];



const services = [
  {
    title: "Dhol Player",
    icon: FaDrum,
    local: "/images/dhol-hero-3.jpg",
    remote:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=85",
    description:
      "Experience the electrifying sound of authentic Punjabi dhol performed by energetic musicians. Our dhol performances bring traditional beats, vibrant rhythms and an unforgettable atmosphere to weddings, baraats, birthday parties, cultural festivals and special celebrations. Whether you need a powerful solo performance or lively beats to get your guests dancing, make every moment full of Punjabi energy. Contact us to discuss your event requirements, performance duration and booking arrangements.",
  },
  {
    title: "Wedding Dhol",
    icon: FaRing,
    local: "/images/dhol-hero-2.jpg",
    remote:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85",
    description:
      "Make your wedding celebrations more vibrant with the powerful beats of traditional Punjabi dhol. From the groom's grand entrance and baraat procession to welcoming guests and celebrating special wedding moments, our dhol services add excitement and cultural charm to your big day. Create an energetic atmosphere where family and friends can dance, celebrate and make beautiful memories together. Get in touch to discuss your wedding date, venue, preferred performance and booking requirements.",
  },
  {
    title: "Bhangra Dance",
    icon: FaUsers,
    local: "/images/bhangra-dance.jpg",
    remote:
      "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=900&q=85",
    description:
      "Bring the vibrant spirit of Punjab to your celebration with energetic Bhangra dance and traditional Punjabi entertainment. Bhangra adds colour, excitement and cultural flavour to weddings, family functions, college festivals, cultural programmes and private events. Whether you are planning a lively wedding celebration or a special cultural gathering, create an atmosphere filled with rhythm, enthusiasm and unforgettable moments. Contact us to enquire about available performers, event arrangements and suitable entertainment options.",
  },
  {
    title: "Baraat with DJ",
    icon: FaMusic,
    local: "/images/baraat-dj.jpg",
    remote:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=85",
    description:
      "Take your wedding baraat to the next level with an exciting combination of powerful Punjabi dhol beats and DJ music. Create a lively procession where traditional rhythms meet modern party sounds, keeping your family and guests entertained throughout the celebration. This combination is ideal for grand wedding entrances, baraat processions, groom arrivals and festive gatherings. Tell us about your venue, event schedule and music preferences so we can discuss suitable DJ and dhol arrangements for your special day.",
  },
  {
    title: "Ghodi Baggi",
    icon: FaHorse,
    local: "/images/ghodi-baggi.jpg",
    remote:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85",
    description:
      "Give the groom's wedding arrival a traditional and royal touch with Ghodi and Baggi arrangements. A beautifully planned wedding procession adds elegance, cultural charm and a memorable experience to your special occasion. Whether you are organising a traditional Punjabi wedding or a grand baraat celebration, discuss the available options to complement your wedding arrangements. Contact us in advance with your wedding date, venue and requirements to enquire about availability, arrangements and pricing.",
  },
  {
    title: "Vintage Car Rent",
    icon: FaCar,
    local: "/images/vintage-car.jpg",
    remote:
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=85",
    description:
      "Add timeless elegance and sophistication to your special occasion with a vintage-style car rental. A classic car can create a beautiful arrival, enhance wedding photography and bring a distinctive touch to your wedding or celebration. Whether you are planning a groom's entry, a wedding photoshoot, an anniversary or another memorable event, explore suitable vehicle arrangements for your requirements. Contact us to discuss the event date, venue, preferred car style, availability and rental details.",
  },
];



const galleryImages = [
  {
    local: "/images/gallery-1.jpg",
    remote:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=90",
    alt: "Wedding celebration",
  },
  {
    local: "/images/gallery-2.jpg",
    remote:
      "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1600&q=90",
    alt: "Festive celebration",
  },
  {
    local: "/images/about-event.jpg",
    remote:
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1600&q=90",
    alt: "Live event",
  },
  {
    local: "/images/vintage-car.jpg",
    remote:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1600&q=90",
    alt: "Live music performance",
  },
  {
    local: "/images/ghodi-baggi.jpg",
    remote:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1600&q=90",
    alt: "Evening event",
  },
  {
    local: "/images/dhol-hero-3.jpg",
    remote:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1600&q=90",
    alt: "Celebration and music",
  },
  {
    local: "/images/gallery-7.jpg",
    remote:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1600&q=90",
    alt: "Wedding gathering",
  },
  {
    local: "/images/gallery-8.jpg",
    remote:
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1600&q=90",
    alt: "Outdoor event",
  },
  {
    local: "/images/gallery-9.jpg",
    remote:
      "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=1600&q=90",
    alt: "Live celebration",
  },
];

const youtubeVideos = [
  {
    id: "so_OnMzL4b4",
    title: "Punjabi Dhol Performance",
  },
  {
    id: "g3tNdRNX4wU",
    title: "Live Celebration Performance",
  },
  {
    id: "o8AST-NcNos",
    title: "Wedding Dhol Highlights",
  },
];


const advantages = [
  {
    icon: FaStar,
    title: "Experienced Team",
    description:
      "Experienced performers who understand the rhythm and energy of every celebration.",
  },
  {
    icon: FaBullseye,
    title: "Professional Service",
    description:
      "Dedicated planning, professional conduct and attention to your event requirements.",
  },
  {
    icon: FaCoins,
    title: "Competitive Pricing",
    description:
      "Flexible service options to help you plan your celebration within your budget.",
  },
  {
    icon: FaClock,
    title: "Punctual Delivery",
    description:
      "Timely coordination to help your event run smoothly from start to finish.",
  },
];

const faqs = [
  {
    question: "Do you provide dhol services for weddings and baraats?",
    answer:
      "Yes. Contact us to discuss dhol performances for weddings, baraats and other celebrations. Availability and arrangements can be confirmed when booking.",
  },
  {
    question: "Which areas do you serve?",
    answer:
      "Our listed address is in Sector 6, Rama Krishna Puram, New Delhi. Contact us to confirm availability for your event location.",
  },
  {
    question: "Can I book dhol for birthdays and corporate events?",
    answer:
      "You can enquire about arrangements for birthdays, private parties, corporate functions and festive gatherings.",
  },
  {
    question: "Can I book DJ with dhol fusion services?",
    answer:
      "You can enquire about combining dhol performances with DJ arrangements. Available options can be discussed before confirming your booking.",
  },
  {
    question: "How can I book your services?",
    answer:
      "Call us or send a WhatsApp message with your event date, venue, required service and preferred timing.",
  },
];

const trustItems = [
  [FaDrum, "Authentic Punjabi Beats", "Traditional rhythm"],
  [FaUsers, "Professional Performers", "Celebration-ready"],
  [FaCalendarCheck, "Event Coordination", "Plan your booking"],
  [FaMusic, "Multiple Services", "One place to enquire"],
];

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeImage, setActiveImage] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  const nextSlide = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % heroSlides.length);
  }, []);

  const previousSlide = useCallback(() => {
    setActiveSlide(
      (prev) => (prev - 1 + heroSlides.length) % heroSlides.length
    );
  }, []);

  const nextImage = useCallback(() => {
    setActiveImage((prev) =>
      prev === null ? null : (prev + 1) % galleryImages.length
    );
  }, []);

  const previousImage = useCallback(() => {
    setActiveImage((prev) =>
      prev === null
        ? null
        : (prev - 1 + galleryImages.length) % galleryImages.length
    );
  }, []);

  // Premium scroll reveals. Each element animates once as it enters view.
  useEffect(() => {
    const elements = document.querySelectorAll(
      ".pd-reveal-left, .pd-reveal-right, .pd-reveal-up, .pd-zoom-reveal"
    );

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("pd-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("pd-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = window.setInterval(nextSlide, 6000);
    return () => window.clearInterval(timer);
  }, [nextSlide]);

  // Keep the fullscreen gallery usable with keyboard and lock background scroll.
  useEffect(() => {
    if (activeImage === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setActiveImage(null);
      if (event.key === "ArrowRight") nextImage();
      if (event.key === "ArrowLeft") previousImage();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeImage, nextImage, previousImage]);

  const currentSlide = heroSlides[activeSlide];

  return (
    <main className="pd-home">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Playfair+Display:wght@500;600;700;800&display=swap');

        .pd-home {
          --navy: #092f5e;
          --navy-dark: #062348;
          --orange: #ff7108;
          --orange-dark: #e75c00;
          --cream: #fffaf0;
          --ink: #142b49;
          --muted: #65748a;
          --line: rgba(9,47,94,.12);
          font-family: 'DM Sans', sans-serif;
          color: var(--ink);
          background: var(--cream);
          width: 100%;
          max-width: 100%;
          overflow-x: clip;
          position: relative;
          isolation: isolate;
        }

        .pd-home *, .pd-home *::before, .pd-home *::after {
          box-sizing: border-box;
        }

        .pd-home img {
          display: block;
          max-width: 100%;
        }

        .pd-home a {
          color: inherit;
          text-decoration: none;
        }

        .pd-home button { font: inherit; }

        .pd-home button:focus-visible,
        .pd-home a:focus-visible {
          outline: 3px solid #ff9b44;
          outline-offset: 3px;
        }
          /* YouTube Videos Section */
.pd-videos {
  background: #fffaf0;
}

.pd-video-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}

.pd-video-card {
  min-width: 0;
  overflow: hidden;
  background: #fff;
  border: 1px solid rgba(9, 47, 94, 0.12);
  border-radius: 18px;
  box-shadow: 0 10px 30px rgba(9, 47, 94, 0.07);
  transition: transform 0.35s ease, box-shadow 0.35s ease;
}

.pd-video-card:hover {
  transform: translateY(-7px);
  box-shadow: 0 18px 40px rgba(9, 47, 94, 0.14);
}

.pd-video-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: #061a32;
}

.pd-video-frame iframe {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
}

.pd-video-info {
  padding: 20px;
}

.pd-video-info h3 {
  margin: 0;
  color: var(--navy);
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 21px;
  line-height: 1.4;
}

.pd-video-info p {
  margin: 9px 0 0;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.7;
}

@media (max-width: 1000px) {
  .pd-video-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 650px) {
  .pd-video-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
  }

  .pd-video-info {
    padding: 17px;
  }
}
        .pd-hero-slide-content {
  opacity: 1;
  visibility: visible;
  transform: none;
  filter: none;
  animation: pdHeroTextIn 0.7s ease both;
}

@keyframes pdHeroTextIn {
  from {
    opacity: 0;
    transform: translateY(18px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.pd-hero-slide-content .pd-kicker,
.pd-hero-slide-content h1,
.pd-hero-slide-content .pd-hero-desc,
.pd-hero-slide-content .pd-hero-actions,
.pd-hero-slide-content .pd-hero-stats,
.pd-hero-slide-content .pd-hero-controls {
  visibility: visible;
}
        .pd-container {
          width: min(1240px, calc(100% - 48px));
          margin-inline: auto;
          min-width: 0;
        }

        .pd-section {
          padding: 94px 0;
          position: relative;
          min-width: 0;
        }

        .pd-kicker {
          color: var(--orange-dark);
          text-transform: uppercase;
          letter-spacing: 4px;
          font-size: 12px;
          font-weight: 800;
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 17px;
        }

        .pd-kicker::before {
          content: '';
          height: 2px;
          width: 28px;
          flex: 0 0 28px;
          background: var(--orange);
        }

        .pd-heading {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(34px, 4vw, 52px);
          line-height: 1.12;
          letter-spacing: -1.4px;
          margin: 0;
          color: var(--navy);
          overflow-wrap: anywhere;
        }

        .pd-heading em { color: var(--orange); font-style: normal; }

        .pd-section-copy {
          max-width: 650px;
          line-height: 1.85;
          color: var(--muted);
          font-size: 15px;
          margin-top: 18px;
        }

        .pd-section-head { margin-bottom: 42px; }
        .pd-center { text-align: center; }
        .pd-center .pd-kicker { justify-content: center; }
        .pd-center .pd-section-copy { margin-inline: auto; }

        .pd-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 11px;
          border: 1px solid transparent;
          border-radius: 999px;
          padding: 15px 23px;
          min-height: 50px;
          max-width: 100%;
          font-size: 14px;
          font-weight: 800;
          cursor: pointer;
          transition: transform .25s, box-shadow .25s, background .25s;
          text-align: center;
        }

        .pd-btn:hover { transform: translateY(-3px); }

        .pd-btn-primary {
          color: white !important;
          background: linear-gradient(120deg, #ff8a00, #ff6500);
          box-shadow: 0 10px 26px rgba(255,105,0,.24);
        }

        .pd-btn-primary:hover {
          box-shadow: 0 14px 32px rgba(255,105,0,.36);
        }

        .pd-btn-outline {
          background: rgba(255,255,255,.85);
          border-color: rgba(9,47,94,.28);
          color: var(--navy) !important;
        }

        .pd-icon-btn {
          display: inline-grid;
          place-items: center;
          width: 44px;
          height: 44px;
          flex: 0 0 44px;
          border-radius: 50%;
          border: 1px solid var(--line);
          background: white;
          color: var(--navy);
          cursor: pointer;
          transition: .25s;
        }

        .pd-icon-btn:hover { color: white; background: var(--orange); }

        /* Premium scroll animations */
        .pd-reveal-left,
        .pd-reveal-right,
        .pd-reveal-up,
        .pd-zoom-reveal {
          opacity: 0;
          transition:
            opacity .85s ease,
            transform .95s cubic-bezier(.2,.7,.2,1),
            filter .85s ease;
          transition-delay: var(--pd-delay, 0ms);
          will-change: opacity, transform;
        }

        .pd-reveal-left {
          transform: translate3d(-65px, 0, 0);
          filter: blur(3px);
        }

        .pd-reveal-right {
          transform: translate3d(65px, 0, 0);
          filter: blur(3px);
        }

        .pd-reveal-up {
          transform: translate3d(0, 45px, 0);
          filter: blur(2px);
        }

        .pd-zoom-reveal {
          transform: scale(.91);
          filter: blur(2px);
        }

        .pd-visible {
          opacity: 1;
          transform: translate3d(0,0,0) scale(1);
          filter: blur(0);
        }

        .pd-drum-mark { color: var(--orange); }

        .pd-beat {
          animation: pdBeat 1.7s ease-in-out infinite;
          transform-origin: center;
        }

        .pd-float { animation: pdFloat 4s ease-in-out infinite; }

        @keyframes pdBeat {
          0%, 100% { transform: scale(1) rotate(0); }
          12% { transform: scale(1.12) rotate(-5deg); }
          24% { transform: scale(1) rotate(4deg); }
          36% { transform: scale(1.08) rotate(-3deg); }
          48% { transform: scale(1) rotate(0); }
        }

        @keyframes pdFloat {
          0%,100% { transform: translateY(0) rotate(-2deg); }
          50% { transform: translateY(-9px) rotate(2deg); }
        }

        @keyframes pdHeroZoom {
          from { transform: scale(1.02); }
          to { transform: scale(1.09); }
        }

        @keyframes pdSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        /* Hero */
        .pd-hero {
          min-height: 620px;
          position: relative;
          display: flex;
          align-items: center;
          background: #fff8eb;
          isolation: isolate;
        }

        .pd-hero-photo {
          position: absolute;
          z-index: -2;
          inset: 0 0 0 37%;
          overflow: hidden;
        }

        .pd-hero-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          animation: pdHeroZoom 12s ease-in-out infinite alternate;
        }

        .pd-hero::after {
          content: '';
          position: absolute;
          z-index: -1;
          inset: 0;
          pointer-events: none;
          background: linear-gradient(
            90deg,
            #fff8eb 0%,
            #fff8eb 30%,
            rgba(255,248,235,.95) 38%,
            rgba(255,248,235,.55) 49%,
            rgba(8,27,53,.03) 68%,
            rgba(4,22,44,.23) 100%
          );
        }

        .pd-hero-pattern {
          position: absolute;
          top: -100px;
          left: -125px;
          width: 330px;
          height: 330px;
          border: 1px solid rgba(255,113,8,.18);
          border-radius: 50%;
          pointer-events: none;
        }

        .pd-hero-pattern::before,
        .pd-hero-pattern::after {
          content: '';
          position: absolute;
          border: 1px dashed rgba(255,113,8,.23);
          border-radius: 50%;
          inset: 22px;
        }

        .pd-hero-pattern::after {
          inset: 46px;
          border-style: solid;
        }

        .pd-hero-inner { padding: 90px 0 105px; position: relative; }
        .pd-hero-content { max-width: 620px; }
        .pd-hero .pd-kicker { letter-spacing: 3px; }

        .pd-hero h1 {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(46px, 5.4vw, 76px);
          line-height: 1.04;
          letter-spacing: -2.8px;
          margin: 0;
          color: var(--navy);
          overflow-wrap: anywhere;
        }

        .pd-hero h1 em {
          color: var(--orange-dark);
          font-style: normal;
          display: block;
        }

        .pd-hero-desc {
          max-width: 490px;
          margin: 23px 0 28px;
          font-size: 16px;
          line-height: 1.85;
          color: #3b4e65;
        }

        .pd-hero-actions { display: flex; flex-wrap: wrap; gap: 12px; }

        .pd-hero-stats {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px 22px;
          margin-top: 35px;
          color: var(--navy);
          font-size: 12px;
          font-weight: 700;
        }

        .pd-hero-stats span {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .pd-hero-stats svg { color: var(--orange); }

        .pd-hero-controls {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 30px;
        }

        .pd-hero-dots { display: flex; gap: 7px; }

        .pd-hero-dot {
          width: 9px;
          height: 9px;
          border-radius: 30px;
          background: #c6cbd1;
          border: 0;
          padding: 0;
          cursor: pointer;
          transition: .3s;
        }

        .pd-hero-dot.active { width: 30px; background: var(--orange); }

        .pd-hero-count {
          color: var(--navy);
          font-size: 12px;
          font-weight: 800;
        }

        .pd-hero-badge {
          position: absolute;
          right: 5%;
          bottom: 46px;
          display: flex;
          align-items: center;
          gap: 13px;
          max-width: calc(100% - 32px);
          padding: 16px 22px;
          background: rgba(255,255,255,.94);
          border: 1px solid rgba(255,255,255,.75);
          border-radius: 16px;
          box-shadow: 0 15px 50px rgba(0,0,0,.16);
          animation: pdFloat 4s ease-in-out infinite;
        }

        .pd-hero-badge-icon {
          width: 46px;
          height: 46px;
          display: grid;
          place-items: center;
          flex: 0 0 46px;
          border-radius: 13px;
          color: white;
          background: var(--orange);
          font-size: 21px;
        }

        .pd-hero-badge strong { display: block; color: var(--navy); font-size: 14px; }
        .pd-hero-badge small { display: block; color: var(--muted); margin-top: 4px; font-size: 11px; }

        /* Trust strip */
        .pd-trust-strip { background: white; border-bottom: 1px solid var(--line); }

        .pd-trust-inner {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          padding: 22px 0;
        }

        .pd-trust-item {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          min-width: 0;
          padding: 8px 15px;
          border-right: 1px solid var(--line);
        }

        .pd-trust-item:last-child { border-right: 0; }
        .pd-trust-item svg { color: var(--orange); font-size: 22px; flex-shrink: 0; }
        .pd-trust-item strong { display: block; font-size: 13px; color: var(--navy); }
        .pd-trust-item small { display: block; margin-top: 4px; color: var(--muted); font-size: 11px; }

        /* About */
        .pd-about-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          align-items: center;
          gap: 70px;
        }

        .pd-about-art { position: relative; padding: 0 35px 35px 0; min-width: 0; }

        .pd-about-main {
          height: 475px;
          border-radius: 180px 180px 24px 24px;
          overflow: hidden;
          background: #f2dfc1;
        }

        .pd-about-main img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 1s ease;
        }

        .pd-about-art:hover .pd-about-main img { transform: scale(1.045); }

        .pd-about-accent {
          position: absolute;
          right: 0;
          bottom: 0;
          width: 180px;
          height: 180px;
          border: 10px solid var(--cream);
          border-radius: 24px;
          overflow: hidden;
          background: white;
        }

        .pd-about-accent img { width: 100%; height: 100%; object-fit: cover; }

        .pd-about-stamp {
          position: absolute;
          left: -24px;
          bottom: 65px;
          width: 125px;
          height: 125px;
          display: grid;
          place-items: center;
          align-content: center;
          gap: 7px;
          text-align: center;
          border-radius: 50%;
          background: var(--orange);
          color: white;
          border: 8px solid var(--cream);
          font-size: 12px;
          font-weight: 800;
          line-height: 1.5;
          box-shadow: 0 12px 30px #ff71083d;
        }

        .pd-about-points {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 15px;
          margin: 27px 0;
        }

        .pd-about-point {
          display: flex;
          align-items: flex-start;
          gap: 9px;
          font-size: 13px;
          font-weight: 700;
        }

        .pd-about-point svg { color: var(--orange); flex-shrink: 0; margin-top: 2px; }

        /* Services */
        .pd-services { background: white; }

        .pd-service-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 23px;
        }

        .pd-service-card {
          min-width: 0;
          background: #fffdf8;
          border: 1px solid #f0e8da;
          border-radius: 19px;
          overflow: hidden;
          transition: transform .4s, box-shadow .4s, border-color .4s;
          box-shadow: 0 5px 18px rgba(9,47,94,.035);
        }

        .pd-service-card:hover {
          transform: translateY(-8px);
          border-color: rgba(255,113,8,.5);
          box-shadow: 0 20px 48px rgba(9,47,94,.1);
        }

        .pd-service-img {
          height: 225px;
          position: relative;
          overflow: hidden;
          background: #f2e6d5;
        }

        .pd-service-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .9s cubic-bezier(.2,.7,.2,1);
        }

        .pd-service-card:hover .pd-service-img img { transform: scale(1.09); }

        .pd-service-icon {
          position: absolute;
          bottom: -1px;
          left: 23px;
          width: 53px;
          height: 53px;
          display: grid;
          place-items: center;
          color: white;
          background: var(--orange);
          border: 5px solid #fffdf8;
          border-radius: 16px;
          font-size: 20px;
          transform: translateY(1px);
        }

        .pd-service-body { padding: 20px 23px 23px; }

        .pd-service-body h3 {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 22px;
          margin: 0 0 12px;
          color: var(--navy);
        }

        .pd-service-body p {
          color: var(--muted);
          font-size: 13px;
          line-height: 1.9;
          min-height: 0;
          margin: 0 0 20px;
        }

        .pd-service-actions { display: flex; flex-wrap: wrap; gap: 9px; }

        .pd-service-actions a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          flex: 1 1 100px;
          min-width: 0;
          padding: 11px 10px;
          border-radius: 9px;
          font-size: 12px;
          font-weight: 800;
          transition: .25s;
        }

        .pd-call { color: var(--navy); background: #edf3fa; }
        .pd-call:hover { background: var(--navy); color: white; }
        .pd-whatsapp { color: white; background: #159b59; }
        .pd-whatsapp:hover { background: #087d45; }

        /* Gallery */
        .pd-gallery {
          background: var(--navy-dark);
          color: white;
          position: relative;
          overflow: hidden;
        }

        .pd-gallery::before,
        .pd-gallery::after {
          content: '✳';
          position: absolute;
          color: rgba(255,113,8,.16);
          font-size: clamp(100px, 18vw, 200px);
          pointer-events: none;
          animation: pdSpin 70s linear infinite;
        }

        .pd-gallery::before { top: -65px; left: -65px; }
        .pd-gallery::after { bottom: -90px; right: -65px; }

        .pd-gallery .pd-heading { color: white; }
        .pd-gallery .pd-section-copy { color: #c4d1e0; }
        .pd-gallery .pd-kicker { color: #ffb052; }

        .pd-gallery-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          grid-auto-rows: 220px;
          gap: 15px;
          position: relative;
          z-index: 1;
          min-width: 0;
        }

        .pd-gallery-item {
          border: 0;
          padding: 0;
          min-width: 0;
          min-height: 0;
          overflow: hidden;
          position: relative;
          border-radius: 13px;
          cursor: zoom-in;
          background: #193c61;
        }

        .pd-gallery-item:nth-child(1),
        .pd-gallery-item:nth-child(6) { grid-row: span 2; }

        .pd-gallery-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .8s ease, filter .4s;
        }

        .pd-gallery-item:hover img {
          transform: scale(1.08);
          filter: brightness(.82);
        }

        .pd-gallery-zoom {
          position: absolute;
          right: 14px;
          top: 14px;
          width: 39px;
          height: 39px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: rgba(255,255,255,.93);
          color: var(--navy);
          opacity: 0;
          transform: translateY(-5px);
          transition: .25s;
        }

        .pd-gallery-item:hover .pd-gallery-zoom,
        .pd-gallery-item:focus-visible .pd-gallery-zoom {
          opacity: 1;
          transform: none;
        }

        /* Why choose us */
        .pd-why-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
        }

        .pd-why-card {
          min-width: 0;
          padding: 29px 23px;
          border: 1px solid var(--line);
          border-radius: 16px;
          background: white;
          transition: .35s;
        }

        .pd-why-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 35px rgba(9,47,94,.08);
        }

        .pd-why-icon {
          width: 57px;
          height: 57px;
          display: grid;
          place-items: center;
          border-radius: 17px;
          background: #fff0e3;
          color: var(--orange);
          font-size: 23px;
          margin-bottom: 24px;
        }

        .pd-why-card h3 {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 20px;
          margin: 0 0 12px;
          color: var(--navy);
        }

        .pd-why-card p {
          font-size: 13px;
          color: var(--muted);
          line-height: 1.8;
          margin: 0;
        }

        /* Booking */
        .pd-booking { padding: 0 0 90px; }

        .pd-booking-box {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
          overflow: hidden;
          padding: 53px 55px;
          border-radius: 24px;
          color: white;
          background: linear-gradient(115deg, #ff8a00 0%, #ff6500 65%, #ed5200 100%);
          box-shadow: 0 18px 45px rgba(255,101,0,.22);
        }

        .pd-booking-box::after {
          content: '';
          position: absolute;
          width: 280px;
          height: 280px;
          right: 24%;
          top: -180px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 50%;
          box-shadow: 0 0 0 28px rgba(255,255,255,.05), 0 0 0 57px rgba(255,255,255,.04);
          pointer-events: none;
        }

        .pd-booking-box h2 {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(30px, 4vw, 43px);
          margin: 0;
          line-height: 1.18;
        }

        .pd-booking-box p {
          margin: 14px 0 0;
          max-width: 570px;
          line-height: 1.8;
          color: rgba(255,255,255,.9);
          font-size: 14px;
        }

        .pd-booking-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          position: relative;
          z-index: 1;
          flex-shrink: 0;
        }

        .pd-booking .pd-btn-primary {
          background: white;
          color: var(--orange-dark) !important;
          box-shadow: none;
        }

        .pd-booking .pd-btn-outline {
          background: rgba(255,255,255,.13);
          color: white !important;
          border-color: rgba(255,255,255,.55);
        }

        /* FAQ */
        .pd-faq-layout {
          display: grid;
          grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr);
          gap: 70px;
          align-items: start;
        }

        .pd-faq-side { position: sticky; top: 30px; }
        .pd-faq-list { border-top: 1px solid var(--line); min-width: 0; }
        .pd-faq-item { border-bottom: 1px solid var(--line); }

        .pd-faq-question {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 18px;
          border: 0;
          background: transparent;
          text-align: left;
          padding: 23px 0;
          color: var(--navy);
          font-size: 15px;
          font-weight: 800;
          cursor: pointer;
        }

        .pd-faq-plus {
          flex-shrink: 0;
          display: grid;
          place-items: center;
          width: 33px;
          height: 33px;
          border-radius: 50%;
          background: #fff0e3;
          color: var(--orange);
          font-size: 19px;
          transition: .25s;
        }

        .pd-faq-question[aria-expanded="true"] .pd-faq-plus {
          color: white;
          background: var(--orange);
          transform: rotate(45deg);
        }

        .pd-faq-answer {
          color: var(--muted);
          font-size: 14px;
          line-height: 1.9;
          padding: 0 35px 22px 0;
          animation: pdAnswerIn .3s both;
        }

        @keyframes pdAnswerIn {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Fullscreen image viewer — mobile-first safe sizing */
        .pd-lightbox {
          position: fixed;
          z-index: 9999;
          inset: 0;
          width: 100%;
          width: 100dvw;
          height: 100%;
          height: 100dvh;
          max-width: 100%;
          display: grid;
          grid-template-columns: 1fr;
          grid-template-rows: minmax(0, 1fr);
          place-items: center;
          padding:
            max(64px, env(safe-area-inset-top))
            max(64px, env(safe-area-inset-right))
            max(64px, env(safe-area-inset-bottom))
            max(64px, env(safe-area-inset-left));
          overflow: hidden;
          background: rgba(2,10,22,.97);
          animation: pdLightboxIn .25s ease both;
          touch-action: pan-y;
        }

        @keyframes pdLightboxIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .pd-lightbox-image {
          display: block;
          width: auto;
          height: auto;
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
          object-position: center;
          border-radius: 6px;
          box-shadow: 0 15px 65px rgba(0,0,0,.3);
          user-select: none;
          -webkit-user-drag: none;
        }

        .pd-lightbox-close {
          position: absolute;
          z-index: 2;
          right: max(16px, env(safe-area-inset-right));
          top: max(16px, env(safe-area-inset-top));
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,.3);
          color: white;
          background: rgba(255,255,255,.1);
          display: grid;
          place-items: center;
          cursor: pointer;
          font-size: 19px;
          transition: .25s;
        }

        .pd-lightbox-close:hover { background: var(--orange); }

        .pd-lightbox-nav {
          position: absolute;
          z-index: 2;
          top: 50%;
          transform: translateY(-50%);
          display: grid;
          place-items: center;
          width: 46px;
          height: 46px;
          border: 1px solid rgba(255,255,255,.3);
          border-radius: 50%;
          background: rgba(255,255,255,.12);
          color: white;
          cursor: pointer;
          font-size: 17px;
          transition: background .25s;
        }

        .pd-lightbox-nav:hover {
          background: var(--orange);
          border-color: var(--orange);
        }

        .pd-lightbox-prev { left: max(15px, env(safe-area-inset-left)); }
        .pd-lightbox-next { right: max(15px, env(safe-area-inset-right)); }

        .pd-lightbox-count {
          position: absolute;
          left: 50%;
          bottom: max(19px, env(safe-area-inset-bottom));
          transform: translateX(-50%);
          color: white;
          font-size: 12px;
          letter-spacing: 2px;
          white-space: nowrap;
        }

        /* Floating contact buttons */
        .pd-floating-contact {
          position: fixed;
          right: max(16px, env(safe-area-inset-right));
          bottom: max(18px, env(safe-area-inset-bottom));
          z-index: 100;
          display: flex;
          flex-direction: column;
          gap: 11px;
        }

        .pd-floating-contact a {
          width: 51px;
          height: 51px;
          display: grid;
          place-items: center;
          color: white;
          border-radius: 50%;
          font-size: 21px;
          box-shadow: 0 7px 23px rgba(0,0,0,.18);
          transition: transform .25s;
        }

        .pd-floating-contact a:hover { transform: scale(1.08) translateY(-3px); }
        .pd-float-wa { background: #159b59; }
        .pd-float-call { background: var(--orange); }

        /* Tablet */
        @media (max-width: 1000px) {
          .pd-hero { min-height: 590px; }
          .pd-hero-photo { left: 29%; }

          .pd-hero::after {
            background: linear-gradient(
              90deg,
              #fff8eb 0%,
              #fff8eb 28%,
              rgba(255,248,235,.94) 40%,
              rgba(255,248,235,.58) 58%,
              rgba(4,22,44,.18) 100%
            );
          }

          .pd-hero-content { max-width: 540px; }
          .pd-hero-badge { right: 3%; bottom: 24px; }
          .pd-about-grid { gap: 40px; }
          .pd-service-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .pd-gallery-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
          .pd-why-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .pd-faq-layout { gap: 40px; }
          .pd-booking-box { padding: 42px 35px; }
        }

        /* Mobile */
        @media (max-width: 650px) {
          .pd-container { width: calc(100% - 32px); }
          .pd-section { padding: 65px 0; }
          .pd-heading { font-size: clamp(30px, 8vw, 36px); letter-spacing: -.8px; }
          .pd-section-copy { font-size: 14px; }
          .pd-kicker { font-size: 10px; letter-spacing: 2px; gap: 9px; }

          .pd-btn {
            padding: 12px 15px;
            min-height: 45px;
            font-size: 12px;
            gap: 8px;
            white-space: normal;
          }

          .pd-hero {
            min-height: 730px;
            align-items: flex-start;
            background: #fff8eb;
          }

          .pd-hero-photo {
            inset: auto 0 0;
            height: 330px;
          }

          .pd-hero-photo img { object-position: center; }

          .pd-hero::after {
            background: linear-gradient(
              180deg,
              #fff8eb 0%,
              #fff8eb 37%,
              rgba(255,248,235,.98) 44%,
              rgba(255,248,235,.8) 52%,
              rgba(255,248,235,.02) 70%,
              rgba(4,22,44,.12) 100%
            );
          }

          .pd-hero-inner { padding: 48px 0 365px; }
          .pd-hero-content { max-width: 100%; }

          .pd-hero h1 {
            font-size: clamp(39px, 10.5vw, 56px);
            letter-spacing: -1.5px;
            line-height: 1.07;
          }

          .pd-hero-desc { font-size: 14px; line-height: 1.7; margin: 16px 0 20px; }
          .pd-hero .pd-kicker { font-size: 9px; letter-spacing: 1.2px; gap: 7px; }
          .pd-hero-actions { gap: 9px; }
          .pd-hero-actions .pd-btn { flex: 1 1 145px; padding: 12px 10px; font-size: 11px; }

          .pd-hero-stats {
            gap: 11px 13px;
            margin-top: 20px;
            font-size: 10px;
          }

          .pd-hero-controls { margin-top: 20px; gap: 9px; }
          .pd-icon-btn { width: 38px; height: 38px; flex-basis: 38px; }
          .pd-hero-count { font-size: 10px; }

          .pd-hero-badge {
            right: 16px;
            bottom: 17px;
            padding: 10px 13px;
            gap: 9px;
            border-radius: 12px;
          }

          .pd-hero-badge-icon { width: 36px; height: 36px; flex-basis: 36px; font-size: 16px; }
          .pd-hero-badge strong { font-size: 12px; }
          .pd-hero-badge small { font-size: 10px; }

          .pd-trust-inner {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            padding: 10px 0;
          }

          .pd-trust-item {
            justify-content: flex-start;
            border-right: 0;
            padding: 13px 6px;
            gap: 9px;
          }

          .pd-trust-item:nth-child(odd) { border-right: 1px solid var(--line); }
          .pd-trust-item svg { font-size: 18px; }
          .pd-trust-item strong { font-size: 10px; line-height: 1.4; }
          .pd-trust-item small { font-size: 10px; line-height: 1.4; }

          .pd-about-grid { grid-template-columns: minmax(0, 1fr); gap: 36px; }
          .pd-about-art { padding: 0 20px 22px 0; margin: 0 9px; }
          .pd-about-main { height: min(350px, 92vw); border-radius: 130px 130px 20px 20px; }
          .pd-about-accent { width: 120px; height: 120px; border-width: 6px; border-radius: 18px; }
          .pd-about-stamp { width: 91px; height: 91px; left: -12px; bottom: 39px; border-width: 6px; font-size: 9px; }
          .pd-about-points { gap: 14px 8px; }
          .pd-about-point { font-size: 11px; line-height: 1.5; }

          .pd-service-grid { grid-template-columns: minmax(0, 1fr); gap: 18px; }
          .pd-service-img { height: 235px; }
          .pd-service-body { padding: 23px 18px 18px; }
          .pd-service-body h3 { font-size: 23px; }
          .pd-service-body p { min-height: 0; font-size: 13px; }
          .pd-service-actions { gap: 8px; }
          .pd-service-actions a { padding: 12px 8px; font-size: 12px; }

          .pd-gallery-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            grid-auto-rows: clamp(120px, 36vw, 175px);
            gap: 9px;
          }

          .pd-gallery-item:nth-child(1),
          .pd-gallery-item:nth-child(6) { grid-row: span 1; }

          .pd-gallery-item:nth-child(3n + 1) { grid-row: span 2; }
          .pd-gallery-item { border-radius: 9px; }
          .pd-gallery-zoom { opacity: 1; transform: none; width: 31px; height: 31px; right: 7px; top: 7px; font-size: 12px; }

          .pd-why-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 11px; }
          .pd-why-card { padding: 18px 13px; border-radius: 13px; }
          .pd-why-icon { width: 43px; height: 43px; font-size: 18px; margin-bottom: 16px; border-radius: 12px; }
          .pd-why-card h3 { font-size: 16px; line-height: 1.35; }
          .pd-why-card p { font-size: 12px; line-height: 1.7; }

          .pd-booking { padding-bottom: 60px; }

          .pd-booking-box {
            flex-direction: column;
            align-items: flex-start;
            padding: 30px 20px;
            gap: 22px;
            border-radius: 17px;
          }

          .pd-booking-box h2 { font-size: clamp(27px, 7.5vw, 33px); }
          .pd-booking-box p { font-size: 13px; }
          .pd-booking-actions { width: 100%; display: grid; grid-template-columns: minmax(0, 1fr); }
          .pd-booking-actions .pd-btn { width: 100%; }

          .pd-faq-layout { grid-template-columns: minmax(0, 1fr); gap: 27px; }
          .pd-faq-side { position: static; }
          .pd-faq-question { font-size: 13px; line-height: 1.6; padding: 18px 0; }
          .pd-faq-answer { font-size: 13px; padding-right: 8px; }

          /* Fullscreen viewer uses the entire phone viewport. */
          .pd-lightbox {
            padding:
              max(66px, env(safe-area-inset-top))
              max(12px, env(safe-area-inset-right))
              max(78px, env(safe-area-inset-bottom))
              max(12px, env(safe-area-inset-left));
          }

          .pd-lightbox-image {
            width: auto;
            height: auto;
            max-width: 100%;
            max-height: 100%;
            object-fit: contain;
            border-radius: 4px;
          }

          .pd-lightbox-close {
            top: max(12px, env(safe-area-inset-top));
            right: max(12px, env(safe-area-inset-right));
            width: 40px;
            height: 40px;
          }

          .pd-lightbox-nav {
            top: auto;
            bottom: max(20px, env(safe-area-inset-bottom));
            transform: none;
            width: 42px;
            height: 42px;
          }

          .pd-lightbox-prev { left: calc(50% - 63px); }
          .pd-lightbox-next { right: calc(50% - 63px); }

          .pd-lightbox-count {
            bottom: max(34px, env(safe-area-inset-bottom));
            font-size: 10px;
            letter-spacing: 1px;
          }

          .pd-floating-contact {
            right: max(10px, env(safe-area-inset-right));
            bottom: max(12px, env(safe-area-inset-bottom));
            gap: 9px;
          }

          .pd-floating-contact a { width: 43px; height: 43px; font-size: 17px; }
        }

        /* Small phones */
        @media (max-width: 380px) {
          .pd-container { width: calc(100% - 24px); }
          .pd-hero h1 { font-size: 38px; }
          .pd-hero-inner { padding-top: 39px; }
          .pd-hero-actions .pd-btn { flex-basis: 100%; }
          .pd-hero-stats { font-size: 9px; gap: 9px; }
          .pd-hero-badge { right: 12px; }
          .pd-trust-item { padding-inline: 4px; }
          .pd-trust-item strong { font-size: 9px; }
          .pd-about-points { grid-template-columns: minmax(0, 1fr); }
          .pd-why-grid { grid-template-columns: minmax(0, 1fr); }
          .pd-gallery-grid { grid-auto-rows: 125px; }
          .pd-service-actions a { font-size: 11px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .pd-home *,
          .pd-home *::before,
          .pd-home *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
            scroll-behavior: auto !important;
          }

          .pd-reveal-left,
          .pd-reveal-right,
          .pd-reveal-up,
          .pd-zoom-reveal {
            opacity: 1;
            transform: none;
            filter: none;
          }
        }
      `}</style>

      {/* HERO */}
      <section className="pd-hero" id="home">
        <div className="pd-hero-pattern" />

        <div className="pd-hero-photo" key={activeSlide}>
          <SmartImage
            local={currentSlide.local}
            remote={currentSlide.remote}
            alt="Punjabi celebration atmosphere"
          />
        </div>

        <div className="pd-container pd-hero-inner">
          <div
  className="pd-hero-content pd-hero-slide-content"
  key={`copy-${activeSlide}`}
>
            <div className="pd-kicker">
              <FaDrum className="pd-drum-mark pd-beat" />
              {currentSlide.eyebrow}
            </div>

            <h1>
              {currentSlide.title}
              <em>{currentSlide.highlight}</em>
            </h1>

            <p className="pd-hero-desc">{currentSlide.description}</p>

            <div className="pd-hero-actions">
              <a
                href={waLink()}
                target="_blank"
                rel="noreferrer"
                className="pd-btn pd-btn-primary"
              >
                Book Your Dholwala <FaArrowRight />
              </a>

              <a href="#gallery" className="pd-btn pd-btn-outline">
                Explore Gallery <FaArrowRight />
              </a>
            </div>

            <div className="pd-hero-stats">
              <span><FaCheckCircle /> Professional Service</span>
              <span><FaDrum /> Traditional Beats</span>
              <span><FaCalendarCheck /> Event Bookings</span>
            </div>

            <div className="pd-hero-controls">
              <button
                className="pd-icon-btn"
                onClick={previousSlide}
                aria-label="Previous slide"
              >
                <FaChevronLeft />
              </button>

              <div className="pd-hero-dots">
                {heroSlides.map((slide, index) => (
                  <button
                    key={slide.eyebrow}
                    className={`pd-hero-dot ${activeSlide === index ? "active" : ""}`}
                    onClick={() => setActiveSlide(index)}
                    aria-label={`Show slide ${index + 1}`}
                    aria-current={activeSlide === index ? "true" : undefined}
                  />
                ))}
              </div>

              <button
                className="pd-icon-btn"
                onClick={nextSlide}
                aria-label="Next slide"
              >
                <FaChevronRight />
              </button>

              <span className="pd-hero-count">
                0{activeSlide + 1} / 0{heroSlides.length}
              </span>
            </div>
          </div>
        </div>

        <div className="pd-hero-badge">
          <div className="pd-hero-badge-icon pd-beat"><FaDrum /></div>
          <div>
            <strong>Every Beat Matters</strong>
            <small>Tradition meets celebration</small>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="pd-trust-strip">
        <div className="pd-container pd-trust-inner">
          {trustItems.map(([Icon, title, subtitle], index) => (
            <div
              className="pd-trust-item pd-reveal-up"
              style={{ "--pd-delay": `${index * 100}ms` }}
              key={title}
            >
              <Icon />
              <div>
                <strong>{title}</strong>
                <small>{subtitle}</small>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="pd-section" id="about">
        <div className="pd-container pd-about-grid">
          <div className="pd-about-art pd-reveal-left">
            <div className="pd-about-main">
              <SmartImage
                local="/images/about-dhol.jpg"
                remote="https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=90"
                alt="Celebration and live performance"
              />
            </div>

            <div className="pd-about-accent">
              <SmartImage
                local="/images/about-event.jpg"
                remote="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=600&q=85"
                alt="Event atmosphere"
              />
            </div>

            <div className="pd-about-stamp pd-beat">
              <FaDrum size={23} />
              <span>THE BEAT<br />OF PUNJAB</span>
            </div>
          </div>

          <div className="pd-reveal-right">
            <div className="pd-kicker">OUR STORY</div>

            <h2 className="pd-heading">
              Celebrations Deserve
              <br />
              <em>Extraordinary Beats.</em>
            </h2>

            <p className="pd-section-copy">
              Bring the spirit of Punjab to your special occasions with energetic
              dhol performances and celebration services. From wedding entrances
              and baraats to private parties and corporate gatherings, create
              moments filled with rhythm, excitement and tradition.
            </p>

            <p className="pd-section-copy">
              We aim to make enquiring and planning simple, with direct contact
              options and arrangements tailored to your event. Share your date,
              location and requirements to discuss the right service for you.
            </p>

            <div className="pd-about-points">
              <div className="pd-about-point"><FaCheckCircle /> Traditional Punjabi energy</div>
              <div className="pd-about-point"><FaCheckCircle /> Multiple event services</div>
              <div className="pd-about-point"><FaCheckCircle /> Direct booking assistance</div>
              <div className="pd-about-point"><FaCheckCircle /> Personalised enquiries</div>
            </div>

            <a
              href={waLink("Hello! I would like to know more about your services.")}
              target="_blank"
              rel="noreferrer"
              className="pd-btn pd-btn-primary"
            >
              Know More <FaArrowRight />
            </a>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="pd-section pd-services" id="services">
        <div className="pd-container">
          <div className="pd-section-head pd-center pd-reveal-up">
            <div className="pd-kicker">WHAT WE OFFER</div>

            <h2 className="pd-heading">
              Services Made for
              <br />
              <em>Every Celebration.</em>
            </h2>

            <p className="pd-section-copy">
              Discover our wedding, music and celebration services. Contact us
              directly to discuss availability, arrangements and pricing.
            </p>
          </div>

          <div className="pd-service-grid">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <article
                  className="pd-service-card pd-zoom-reveal"
                  key={service.title}
                  style={{ "--pd-delay": `${(index % 3) * 130}ms` }}
                >
                  <div className="pd-service-img">
                    <SmartImage
                      local={service.local}
                      remote={service.remote}
                      alt={service.title}
                    />
                    <div className="pd-service-icon"><Icon /></div>
                  </div>

                  <div className="pd-service-body">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>

                    <div className="pd-service-actions">
                      <a href={callLink} className="pd-call">
                        <FaPhoneAlt /> Call Now
                      </a>

                      <a
                        href={waLink(
                          `Hello! I am interested in your ${service.title} service. Please share the details.`
                        )}
                        target="_blank"
                        rel="noreferrer"
                        className="pd-whatsapp"
                      >
                        <FaWhatsapp /> WhatsApp
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* YOUTUBE VIDEOS */}
<section className="pd-section pd-videos" id="videos">
  <div className="pd-container">
    <div className="pd-section-head pd-center pd-reveal-up">
      <div className="pd-kicker">WATCH OUR PERFORMANCES</div>

      <h2 className="pd-heading">
        Feel the Beat.
        <br />
        <em>Watch the Energy.</em>
      </h2>

      <p className="pd-section-copy">
        Experience the excitement of Punjabi dhol performances,
        wedding celebrations and live entertainment.
      </p>
    </div>

    <div className="pd-video-grid">
      {youtubeVideos.map((video, index) => (
        <article
          className="pd-video-card pd-zoom-reveal"
          key={video.id}
          style={{ "--pd-delay": `${index * 120}ms` }}
        >
          <div className="pd-video-frame">
            <iframe
              src={`https://www.youtube.com/embed/${video.id}?autoplay=1&mute=1&playsinline=1&controls=1&rel=0`}
              title={video.title}
              loading="lazy"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>

          <div className="pd-video-info">
            <h3>{video.title}</h3>
            <p>
              Experience the rhythm, tradition and vibrant
              energy of Punjabi celebrations.
            </p>
          </div>
        </article>
      ))}
    </div>
  </div>
</section>

      {/* GALLERY */}
      <section className="pd-section pd-gallery" id="gallery">
        <div className="pd-container">
          <div className="pd-section-head pd-reveal-left">
            <div className="pd-kicker">OUR GALLERY</div>

            <h2 className="pd-heading">
              Moments Worth
              <br />
              <em>Remembering.</em>
            </h2>

            <p className="pd-section-copy">
              Explore the atmosphere of weddings, live music and special events.
              Select any image to view it in fullscreen.
            </p>
          </div>

          <div className="pd-gallery-grid">
            {galleryImages.map((item, index) => (
              <button
                type="button"
                className="pd-gallery-item pd-zoom-reveal"
                key={item.local}
                style={{ "--pd-delay": `${(index % 4) * 90}ms` }}
                onClick={() => setActiveImage(index)}
                aria-label={`Open gallery image ${index + 1}`}
              >
                <SmartImage
                  local={item.local}
                  remote={item.remote}
                  alt={item.alt}
                />

                <span className="pd-gallery-zoom" aria-hidden="true">
                  <FaArrowRight />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FULLSCREEN GALLERY VIEWER */}
      {activeImage !== null && (
        <div
          className="pd-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen gallery"
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveImage(null);
          }}
        >
          <button
            type="button"
            className="pd-lightbox-close"
            onClick={() => setActiveImage(null)}
            aria-label="Close fullscreen image"
            autoFocus
          >
            <FaTimes />
          </button>

          <button
            type="button"
            className="pd-lightbox-nav pd-lightbox-prev"
            onClick={previousImage}
            aria-label="Previous image"
          >
            <FaChevronLeft />
          </button>

          <SmartImage
            key={galleryImages[activeImage].local}
            local={galleryImages[activeImage].local}
            remote={galleryImages[activeImage].remote}
            alt={galleryImages[activeImage].alt}
            className="pd-lightbox-image"
          />

          <button
            type="button"
            className="pd-lightbox-nav pd-lightbox-next"
            onClick={nextImage}
            aria-label="Next image"
          >
            <FaChevronRight />
          </button>

          <div className="pd-lightbox-count">
            {activeImage + 1} / {galleryImages.length}
          </div>
        </div>
      )}

      {/* WHY CHOOSE US */}
      <section className="pd-section" id="why-us">
        <div className="pd-container">
          <div className="pd-section-head pd-center pd-reveal-up">
            <div className="pd-kicker">WHY CHOOSE US</div>

            <h2 className="pd-heading">
              More Than Music.
              <br />
              <em>It's an Experience.</em>
            </h2>

            <p className="pd-section-copy">
              A celebration should feel special from the first conversation to
              the final beat.
            </p>
          </div>

          <div className="pd-why-grid">
            {advantages.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  className="pd-why-card pd-reveal-up"
                  key={item.title}
                  style={{ "--pd-delay": `${index * 110}ms` }}
                >
                  <div className="pd-why-icon pd-beat"><Icon /></div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BOOKING CTA */}
      <section className="pd-booking" id="contact">
        <div className="pd-container">
          <div className="pd-booking-box pd-zoom-reveal">
            <div>
              <h2>
                Ready to Make Your
                <br />
                Celebration Memorable?
              </h2>

              <p>
                Tell us about your special occasion. Get in touch to discuss
                your preferred service, event date, location and arrangements.
              </p>
            </div>

            <div className="pd-booking-actions">
              <a
                href={waLink("Hello! I want to enquire about booking Punjabi Dholwala services.")}
                target="_blank"
                rel="noreferrer"
                className="pd-btn pd-btn-primary"
              >
                <FaWhatsapp /> Book on WhatsApp
              </a>

              <a href={callLink} className="pd-btn pd-btn-outline">
                <FaPhoneAlt /> Call Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="pd-section" id="faq">
        <div className="pd-container pd-faq-layout">
          <div className="pd-faq-side pd-reveal-left">
            <div className="pd-kicker">GOT QUESTIONS?</div>

            <h2 className="pd-heading">
              Frequently Asked
              <br />
              <em>Questions.</em>
            </h2>

            <p className="pd-section-copy">
              Find out more about our dhol services and booking process.
              Still have a question? We are just a call away.
            </p>

            <a href={callLink} className="pd-btn pd-btn-primary">
              <FaPhoneAlt /> Talk to Us
            </a>
          </div>

          <div className="pd-faq-list pd-reveal-right">
            {faqs.map((faq, index) => (
              <div className="pd-faq-item" key={faq.question}>
                <button
                  type="button"
                  className="pd-faq-question"
                  aria-expanded={openFaq === index}
                  onClick={() =>
                    setOpenFaq((previous) => previous === index ? -1 : index)
                  }
                >
                  <span>{faq.question}</span>
                  <span className="pd-faq-plus">+</span>
                </button>

                {openFaq === index && (
                  <div className="pd-faq-answer">{faq.answer}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}