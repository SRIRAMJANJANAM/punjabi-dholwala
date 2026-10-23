import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(
    () => window.innerWidth <= 900
  );

  const navigate = useNavigate();

  const links = [
    { label: "Home", path: "/" },
    { label: "Services", path: "/services" },
    { label: "Gallery", path: "/gallery" },
    { label: "Contact Us", path: "/contact" },
  ];

  const goToPage = (path) => {
    setMenuOpen(false);
    navigate(path);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    const handleResize = () => {
      const mobile = window.innerWidth <= 900;
      setIsMobile(mobile);

      if (!mobile) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });
    window.addEventListener("resize", handleResize);

    handleScroll();
    handleResize();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    const navbar = document.querySelector(".dhol-nav");

    if (!navbar) return undefined;

    const updateNavbarHeight = () => {
      document.documentElement.style.setProperty(
        "--dhol-navbar-height",
        `${navbar.offsetHeight}px`
      );
    };

    updateNavbarHeight();

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(updateNavbarHeight)
        : null;

    observer?.observe(navbar);
    window.addEventListener("resize", updateNavbarHeight);

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", updateNavbarHeight);
      document.documentElement.style.removeProperty(
        "--dhol-navbar-height"
      );
    };
  }, [scrolled, isMobile]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  return (
    <>
      <style>{`
        .dhol-nav,
        .dhol-nav *,
        .dhol-backdrop {
          box-sizing: border-box;
        }

        .dhol-nav {
          --dhol-navy: #082e5d;
          --dhol-orange: #f36b08;
          --dhol-cream: #fffaf1;
          --dhol-gold: #ffbd60;

          position: sticky;
          top: 0;
          left: 0;
          z-index: 99999;
          width: 100%;
          background: rgba(255, 251, 244, 0.98);
          border-bottom: 1px solid rgba(219, 190, 148, 0.42);
          font-family: "DM Sans", "Segoe UI", sans-serif;
          transition: box-shadow 0.3s ease,
            background 0.3s ease;
        }

        .dhol-nav.is-scrolled {
          background: rgba(255, 251, 244, 0.97);
          box-shadow: 0 10px 35px rgba(8, 46, 93, 0.10);
          backdrop-filter: blur(18px);
        }

        .dhol-nav-container {
          width: min(1380px, calc(100% - 80px));
          min-height: 100px;
          margin: auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
          transition: min-height 0.3s ease;
        }

        .dhol-nav.is-scrolled .dhol-nav-container {
          min-height: 84px;
        }

        .dhol-brand {
          display: flex;
          align-items: center;
          justify-content: flex-start;
          flex: 0 0 auto;
          width: 270px;
          height: 85px;
          padding: 0;
          border: none;
          background: transparent;
          cursor: pointer;
        }

        .dhol-brand img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: contain;
          object-position: left center;
          transition: transform 0.3s ease;
        }

        .dhol-brand:hover img {
          transform: scale(1.025);
        }

        .dhol-nav-right {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 30px;
        }

        .dhol-nav-links {
          display: flex;
          align-items: center;
          gap: clamp(22px, 2.5vw, 40px);
        }

        .dhol-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 52px;
          padding: 5px 0;
          border: 0;
          background: transparent;
          color: var(--dhol-navy);
          font-size: 16px;
          font-weight: 650;
          white-space: nowrap;
          text-decoration: none;
          cursor: pointer;
          transition: color 0.25s ease;
        }

        .dhol-link::after {
          content: "";
          position: absolute;
          bottom: 2px;
          left: 0;
          width: 100%;
          height: 3px;
          border-radius: 10px;
          background: linear-gradient(
            90deg,
            var(--dhol-orange),
            var(--dhol-gold)
          );
          transform: scaleX(0);
          transform-origin: right;
          transition: transform 0.3s ease;
        }

        .dhol-link:hover,
        .dhol-link.active {
          color: var(--dhol-orange);
        }

        .dhol-link:hover::after,
        .dhol-link.active::after {
          transform: scaleX(1);
          transform-origin: left;
        }

        .dhol-book {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          min-width: 145px;
          min-height: 52px;
          padding: 0 22px;
          border: 1px solid var(--dhol-orange);
          border-radius: 100px;
          background: var(--dhol-orange);
          color: white;
          font-size: 15px;
          font-weight: 750;
          white-space: nowrap;
          cursor: pointer;
          box-shadow: 0 7px 18px rgba(243, 107, 8, 0.16);
          transition: transform 0.25s ease,
            box-shadow 0.25s ease, background 0.25s ease;
        }

        .dhol-book:hover {
          background: #dc5900;
          transform: translateY(-2px);
          box-shadow: 0 12px 28px rgba(243, 107, 8, 0.25);
        }

        .dhol-book-arrow {
          font-size: 21px;
          line-height: 1;
          transition: transform 0.25s ease;
        }

        .dhol-book:hover .dhol-book-arrow {
          transform: translateX(4px);
        }

        .dhol-phone {
          display: flex;
          align-items: center;
          gap: 11px;
          padding-left: 18px;
          border-left: 1px solid #e8dac6;
          color: var(--dhol-navy);
          text-decoration: none;
        }

        .dhol-phone-icon {
          display: grid;
          place-items: center;
          width: 42px;
          height: 42px;
          flex: 0 0 auto;
          border: 1px solid #f4d7b5;
          border-radius: 50%;
          background: #fff1df;
          color: var(--dhol-orange);
        }

        .dhol-phone-icon svg {
          width: 19px;
          height: 19px;
        }

        .dhol-phone-label {
          display: block;
          margin-bottom: 4px;
          color: #8c7963;
          font-size: 10px;
          font-weight: 750;
          letter-spacing: 0.09em;
          text-transform: uppercase;
        }

        .dhol-phone-number {
          display: block;
          color: var(--dhol-navy);
          font-size: 14px;
          font-weight: 750;
          white-space: nowrap;
        }

        .dhol-menu-toggle {
          display: none;
          position: relative;
          z-index: 100003;
          align-items: center;
          justify-content: center;
          width: 46px;
          height: 46px;
          flex: 0 0 auto;
          border: 1px solid #edddc7;
          border-radius: 14px;
          background: #fffaf1;
          color: var(--dhol-navy);
          cursor: pointer;
        }

        .dhol-menu-toggle svg {
          display: block;
          width: 25px;
          height: 25px;
        }

        .dhol-menu-toggle .menu-line {
          transform-origin: center;
          transition: transform 0.25s ease, opacity 0.2s ease;
        }

        .dhol-menu-toggle.is-open .line-one {
          transform: translateY(6px) rotate(45deg);
        }

        .dhol-menu-toggle.is-open .line-two {
          opacity: 0;
        }

        .dhol-menu-toggle.is-open .line-three {
          transform: translateY(-6px) rotate(-45deg);
        }

        .dhol-mobile-heading,
        .dhol-mobile-book,
        .dhol-mobile-phone {
          display: none;
        }

        .dhol-nav a:focus-visible,
        .dhol-nav button:focus-visible {
          outline: 3px solid rgba(243, 107, 8, 0.5);
          outline-offset: 4px;
        }

        @media (max-width: 1180px) and (min-width: 901px) {
          .dhol-nav-container {
            width: calc(100% - 36px);
            gap: 18px;
          }

          .dhol-brand {
            width: 220px;
            height: 76px;
          }

          .dhol-nav-right {
            gap: 20px;
          }

          .dhol-nav-links {
            gap: 20px;
          }

          .dhol-link {
            font-size: 14px;
          }

          .dhol-phone {
            padding-left: 12px;
          }

          .dhol-phone-number {
            font-size: 12px;
          }

          .dhol-book {
            min-width: 120px;
            padding: 0 16px;
          }
        }

        @media (max-width: 900px) {
          .dhol-nav {
            position: fixed !important;
            top: 0 !important;
            left: 0 !important;
            right: 0 !important;
            width: 100% !important;
            z-index: 99999 !important;
          }

          .dhol-nav-container {
            width: calc(100% - 28px);
            min-height: 76px;
            gap: 10px;
          }

          .dhol-nav.is-scrolled .dhol-nav-container {
            min-height: 70px;
          }

          .dhol-brand {
            width: min(220px, calc(100vw - 100px));
            height: 68px;
          }

          .dhol-menu-toggle {
            display: inline-flex;
          }

          .dhol-desktop-phone,
          .dhol-desktop-book {
            display: none;
          }

          /* Closed drawer */
          .dhol-nav-right {
            position: fixed !important;
            top: 0 !important;
            right: 0 !important;
            bottom: 0 !important;
            z-index: 100001 !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: stretch !important;
            justify-content: flex-start !important;
            gap: 22px !important;
            width: min(360px, 91vw) !important;
            height: 100vh;
            height: 100dvh;
            max-height: 100dvh;
            padding: 24px 20px !important;
            padding-top: max(24px, env(safe-area-inset-top)) !important;
            padding-bottom: max(24px, env(safe-area-inset-bottom)) !important;
            overflow-x: hidden !important;
            overflow-y: auto !important;
            overscroll-behavior: contain;
            background: #fffaf1 !important;
            border-left: 1px solid #eadcc8;
            box-shadow: -20px 0 60px rgba(8, 46, 93, 0.18);
            transform: translate3d(105%, 0, 0);
            visibility: hidden;
            opacity: 0;
            pointer-events: none;
            transition: transform 0.35s ease,
              opacity 0.25s ease, visibility 0.35s ease;
          }

          /* Open drawer */
          .dhol-nav-right.drawer-open {
            transform: translate3d(0, 0, 0) !important;
            visibility: visible !important;
            opacity: 1 !important;
            pointer-events: auto !important;
          }

          .dhol-mobile-heading {
            display: flex !important;
            align-items: center;
            justify-content: space-between;
            min-height: 75px;
            padding-bottom: 15px;
            border-bottom: 1px solid #eadcc8;
          }

          .dhol-drawer-logo {
            display: block;
            width: 210px;
            max-width: 100%;
            height: 68px;
            object-fit: contain;
            object-position: left center;
          }

          .dhol-nav-links {
            display: flex !important;
            flex-direction: column !important;
            align-items: stretch !important;
            gap: 8px !important;
            width: 100% !important;
          }

          .dhol-link {
            display: flex !important;
            align-items: center;
            justify-content: space-between;
            width: 100% !important;
            min-height: 56px !important;
            padding: 12px 14px !important;
            border: 1px solid transparent;
            border-radius: 12px;
            background: transparent;
            color: #082e5d !important;
            font-size: 17px !important;
            font-weight: 700;
            text-align: left;
            text-decoration: none;
            opacity: 1 !important;
            visibility: visible !important;
            transform: none !important;
            transition: background 0.2s ease,
              color 0.2s ease, border-color 0.2s ease;
          }

          .dhol-link::after {
            content: "›" !important;
            position: static !important;
            display: block !important;
            width: auto !important;
            height: auto !important;
            border: 0 !important;
            background: none !important;
            color: #f36b08 !important;
            font-size: 27px !important;
            line-height: 1 !important;
            opacity: 1 !important;
            transform: none !important;
          }

          .dhol-link:hover,
          .dhol-link.active {
            background: #fff0df !important;
            border-color: #f4dfc7 !important;
            color: #f36b08 !important;
          }

          .dhol-mobile-book {
            display: inline-flex !important;
            align-items: center;
            justify-content: center;
            width: 100%;
            min-height: 54px;
            flex-shrink: 0;
            opacity: 1 !important;
            visibility: visible !important;
            transform: none !important;
          }

          .dhol-mobile-phone {
            display: flex !important;
            align-items: center;
            gap: 13px;
            width: 100%;
            margin-top: 0;
            padding: 17px 13px;
            flex-shrink: 0;
            border: 1px solid #efdfca;
            border-radius: 14px;
            background: #fff;
            color: #082e5d;
            text-decoration: none;
            opacity: 1 !important;
            visibility: visible !important;
            transform: none !important;
          }

          .dhol-mobile-phone .dhol-phone-number {
            font-size: 15px;
          }

          /* Dark overlay behind drawer */
          .dhol-backdrop {
            position: fixed !important;
            inset: 0 !important;
            z-index: 100000 !important;
            display: block;
            width: 100%;
            height: 100%;
            margin: 0;
            padding: 0;
            border: 0;
            background: rgba(4, 22, 43, 0.48);
            backdrop-filter: blur(3px);
            -webkit-backdrop-filter: blur(3px);
            cursor: pointer;
          }
        }

        @media (max-width: 480px) {
          .dhol-nav-container {
            width: calc(100% - 24px);
            min-height: 74px;
          }

          .dhol-nav.is-scrolled .dhol-nav-container {
            min-height: 68px;
          }

          .dhol-brand {
            width: min(195px, calc(100vw - 90px));
            height: 64px;
          }

          .dhol-menu-toggle {
            width: 44px;
            height: 44px;
            border-radius: 13px;
          }

          .dhol-nav-right {
            width: min(350px, 91vw) !important;
            padding-left: 18px !important;
            padding-right: 18px !important;
          }

          .dhol-drawer-logo {
            width: 190px;
            height: 64px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .dhol-nav *,
          .dhol-nav *::before,
          .dhol-nav *::after,
          .dhol-backdrop {
            animation: none !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <header className={`dhol-nav ${scrolled ? "is-scrolled" : ""}`}>
        <div className="dhol-nav-container">
          <button
            type="button"
            className="dhol-brand"
            onClick={() => goToPage("/")}
            aria-label="Punjabi Dholwala home"
          >
            <img src="/logo.png" alt="Punjabi Dholwala" />
          </button>

          <div
            className={`dhol-nav-right ${
              menuOpen ? "drawer-open" : ""
            }`}
            id="dhol-navigation"
            aria-hidden={isMobile && !menuOpen}
            inert={isMobile && !menuOpen ? "" : undefined}
          >
            <div className="dhol-mobile-heading">
              <img
                className="dhol-drawer-logo"
                src="/logo.png"
                alt="Punjabi Dholwala"
              />
            </div>

            <nav
              className="dhol-nav-links"
              aria-label="Main navigation"
            >
              {links.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === "/"}
                  className={({ isActive }) =>
                    `dhol-link ${isActive ? "active" : ""}`
                  }
                  onClick={() => setMenuOpen(false)}
                  tabIndex={isMobile && !menuOpen ? -1 : 0}
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <button
              type="button"
              className="dhol-book dhol-mobile-book"
              onClick={() => goToPage("/contact")}
            >
              Book Your Dholwala
              <span className="dhol-book-arrow">→</span>
            </button>

            <a
              className="dhol-mobile-phone"
              href="tel:+919767881122"
              onClick={() => setMenuOpen(false)}
            >
              <span className="dhol-phone-icon">
                <PhoneIcon />
              </span>

              <span>
                <span className="dhol-phone-label">
                  Call For Booking
                </span>
                <span className="dhol-phone-number">
                  +91 97678 81122
                </span>
              </span>
            </a>
          </div>

          <div className="dhol-desktop-phone">
            <a className="dhol-phone" href="tel:+919767881122">
              <span className="dhol-phone-icon">
                <PhoneIcon />
              </span>

              <span>
                <span className="dhol-phone-label">
                  Call For Booking
                </span>
                <span className="dhol-phone-number">
                  +91 97678 81122
                </span>
              </span>
            </a>
          </div>

          <button
            type="button"
            className="dhol-book dhol-desktop-book"
            onClick={() => goToPage("/contact")}
          >
            Book Now
            <span className="dhol-book-arrow">→</span>
          </button>

          <button
            type="button"
            className={`dhol-menu-toggle ${
              menuOpen ? "is-open" : ""
            }`}
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="dhol-navigation"
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                className="menu-line line-one"
                d="M4 6H20"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                className="menu-line line-two"
                d="M4 12H20"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                className="menu-line line-three"
                d="M4 18H20"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {isMobile && menuOpen && (
          <button
            type="button"
            className="dhol-backdrop"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
          />
        )}
      </header>
    </>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7.2 3.5H4.8c-.8 0-1.4.7-1.3 1.5.8 8.2 7.3 14.7 15.5 15.5.8.1 1.5-.5 1.5-1.3v-2.5c0-.6-.4-1.1-1-1.2l-3.2-.7c-.5-.1-1 .1-1.3.5l-1.4 1.7a15 15 0 0 1-5.6-5.6l1.7-1.4c.4-.3.6-.8.5-1.3l-.7-3.2c-.1-.6-.6-1-1.3-1Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}