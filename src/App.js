
import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";

// Individual pages
import AboutUs from "./components/AboutUs";
import DholPlayersPune from "./components/DholPlayersPune";
import WeddingSangeet from "./components/WeddingSangeet";
import FestivalsCulturalEvents from "./components/FestivalsCulturalEvents";
import CorporateEvents from "./components/CorporateEvents";
import BirthdayPrivateCelebrations from "./components/BirthdayPrivateCelebrations";
import ReligiousTraditionalCeremonies from "./components/ReligiousTraditionalCeremonies";

function FloatingContactButtons() {
  const phoneNumber = "919767881122";

  const message = encodeURIComponent(
    "Hello Punjabi Dholwala! I would like to enquire about your dhol services and booking."
  );

  return (
    <>
      <style>{`
        .pd-floating-contact {
          position: fixed;
          right: max(16px, env(safe-area-inset-right));
          bottom: max(20px, env(safe-area-inset-bottom));
          z-index: 2147483647;
          display: flex;
          flex-direction: column;
          gap: 13px;
        }

        .pd-floating-contact a {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 56px;
          height: 56px;
          border: 2px solid white;
          border-radius: 50%;
          color: white;
          text-decoration: none;
          box-shadow: 0 5px 20px rgba(0,0,0,.22);
          transition: transform .25s ease;
        }

        .pd-floating-contact a:hover {
          transform: scale(1.08);
        }

        .pd-float-wa { background: #20bd5a; }
        .pd-float-call { background: #f36b08; }

        .pd-floating-contact svg {
          width: 27px;
          height: 27px;
          fill: none;
          stroke: currentColor;
          pointer-events: none;
        }

        .pd-floating-contact .pd-wa-svg {
          fill: currentColor;
          stroke: none;
        }

        @media(max-width:600px) {
          .pd-floating-contact {
            right: 12px;
            bottom: 16px;
            gap: 10px;
          }

          .pd-floating-contact a {
            width: 49px;
            height: 49px;
          }

          .pd-floating-contact svg {
            width: 24px;
            height: 24px;
          }
        }

        @media(prefers-reduced-motion:reduce) {
          .pd-floating-contact a { transition: none; }
        }
      `}</style>

      <div className="pd-floating-contact" aria-label="Quick contact options">
        <a
          className="pd-float-wa"
          href={`https://wa.me/${phoneNumber}?text=${message}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Punjabi Dholwala on WhatsApp"
          title="WhatsApp us"
        >
          <svg className="pd-wa-svg" viewBox="0 0 32 32" aria-hidden="true">
            <path d="M16.02 3C8.85 3 3.02 8.77 3.02 15.88c0 2.28.61 4.5 1.78 6.45L3 29l6.87-1.79a13.1 13.1 0 0 0 6.15 1.53h.01c7.17 0 13-5.77 13-12.87 0-3.44-1.35-6.67-3.8-9.1A12.9 12.9 0 0 0 16.02 3zm0 23.57h-.01c-1.91 0-3.78-.51-5.41-1.48l-.39-.23-4.08 1.06 1.09-3.96-.25-.4a10.62 10.62 0 0 1-1.63-5.68c0-5.88 4.8-10.66 10.69-10.66 2.85 0 5.53 1.11 7.55 3.12a10.56 10.56 0 0 1 3.13 7.53c0 5.89-4.8 10.68-10.69 10.68zm5.87-7.99c-.32-.16-1.91-.94-2.21-1.05-.3-.11-.51-.16-.73.16-.21.32-.83 1.05-1.02 1.27-.19.21-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.59-.96-.85-1.61-1.91-1.8-2.23-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.56-.08-.16-.73-1.75-1-2.39-.26-.63-.53-.54-.73-.55h-.62c-.21 0-.56.08-.86.4-.3.32-1.13 1.1-1.13 2.69s1.16 3.12 1.32 3.34c.16.21 2.28 3.47 5.52 4.87.77.33 1.37.53 1.84.68.77.24 1.47.21 2.02.13.62-.09 1.91-.78 2.18-1.53.27-.75.27-1.4.19-1.53-.08-.14-.29-.22-.62-.38z" />
          </svg>
        </a>

        <a
          className="pd-float-call"
          href="tel:+919767881122"
          aria-label="Call Punjabi Dholwala"
          title="Call us"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 11.2 18.8a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 3.18 2 2 0 0 1 4.08 1h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.06 8.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.35 1.84.58 2.8.7A2 2 0 0 1 22 16.92Z"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </>
  );
}

export default function App() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  const activePage = (() => {
    const path = location.pathname;

    if (path === "/services") return "Services";
    if (path === "/gallery") return "Gallery";
    if (path === "/contact") return "Contact";
    if (path === "/about-dhol-players-pune") return "About Us";

    if (path === "/dhol-players-in-pune") return "Dhol Players";
    if (path === "/dhol-players-for-wedding-sangeet-pune") return "Wedding & Sangeet";
    if (path === "/dhol-players-for-festival-cultural-events-pune") return "Festivals & Cultural Events";
    if (path === "/dhol-players-for-corporate-events-pune") return "Corporate Events";
    if (path === "/dhol-players-for-birthday-private-celebrations-pune") return "Birthday & Private Celebrations";
    if (path === "/dhol-players-for-religious-traditional-ceremonies-pune") return "Religious & Traditional Ceremonies";

    return "Home";
  })();

  return (
    <>
      <Navbar activePage={activePage} />

      <main>
        <Routes>
          {/* Existing pages */}
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />

          {/* About Us */}
          <Route path="/about-dhol-players-pune" element={<AboutUs />} />

          {/* Dhol Players */}
          <Route
            path="/dhol-players-in-pune"
            element={<DholPlayersPune />}
          />

          {/* Wedding & Sangeet */}
          <Route
            path="/dhol-players-for-wedding-sangeet-pune"
            element={<WeddingSangeet />}
          />

          {/* Festivals & Cultural Events */}
          <Route
            path="/dhol-players-for-festival-cultural-events-pune"
            element={<FestivalsCulturalEvents />}
          />

          {/* Corporate & Special Events */}
          <Route
            path="/dhol-players-for-corporate-events-pune"
            element={<CorporateEvents />}
          />

          {/* Birthday & Private Celebrations */}
          <Route
            path="/dhol-players-for-birthday-private-celebrations-pune"
            element={<BirthdayPrivateCelebrations />}
          />

          {/* Religious & Traditional Ceremonies */}
          <Route
            path="/dhol-players-for-religious-traditional-ceremonies-pune"
            element={<ReligiousTraditionalCeremonies />}
          />

          {/* Fallback */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <Footer />

      <FloatingContactButtons />
    </>
  );
}
