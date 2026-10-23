
import React, { useState, useEffect, useCallback, useRef } from "react";

const WHATSAPP_NUMBER = "919767881122";

const galleryImages = [
  {
    id: 1,
    title: "Punjabi Dhol Player",
    category: "Dhol",
    src: "/images/about-dhol.jpg",
    fallback:
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 2,
    title: "Wedding Dhol Celebration",
    category: "Wedding",
    src: "/images/about-event.jpg",
    fallback:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 3,
    title: "Punjabi Dhol Performance",
    category: "Dhol",
    src: "/images/baraat-dj.jpg",
    fallback:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 4,
    title: "Bhangra Dance Celebration",
    category: "Dance",
    src: "/images/bhangra-dance.jpg",
    fallback:
      "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 5,
    title: "Traditional Safa Pagdi",
    category: "Wedding",
    src: "/images/dance.jpg",
    fallback:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 6,
    title: "Grand Baraat Celebration",
    category: "Wedding",
    src: "/images/ghodi-baggi.jpg",
    fallback:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 7,
    title: "Vintage Wedding Car",
    category: "Wedding",
    src: "/images/vintage-car.jpg",
    fallback:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 8,
    title: "Wedding Moments",
    category: "Wedding",
    src: "/images/dhol-hero-1.jpg",
    fallback:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 9,
    title: "Live Event Celebration",
    category: "Events",
    src: "/images/ghodi-baggi1.jpg",
    fallback:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 10,
    title: "Wedding Festivities",
    category: "Events",
    src: "/images/gallery-9.jpg",
    fallback:
      "https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 11,
    title: "Festive Lights",
    category: "Events",
    src: "/images/gallery-7.jpg",
    fallback:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 12,
    title: "Wedding Decoration",
    category: "Wedding",
    src: "/images/gallery-1.jpg",
    fallback:
      "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1200&q=85",
  },
];

const categories = ["All", "Dhol", "Wedding", "Dance", "Events"];

function ArrowLeftIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round"
      strokeLinejoin="round" aria-hidden="true">
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round"
      strokeLinejoin="round" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round"
      aria-hidden="true">
      <path d="m18 6-12 12M6 6l12 12" />
    </svg>
  );
}

function ExpandIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"
      strokeLinejoin="round" aria-hidden="true">
      <path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3M21 16v3a2 2 0 0 1-2 2h-3" />
    </svg>
  );
}

function GalleryImage({ image, index, onClick }) {
  const [imageSrc, setImageSrc] = useState(image.src);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setImageSrc(image.src);
    setFailed(false);
  }, [image.src]);

  return (
    <button
      type="button"
      className={`gallery-card reveal ${
        index % 2 === 0 ? "reveal-left" : "reveal-right"
      }`}
      style={{ "--card-delay": `${(index % 3) * 100}ms` }}
      onClick={() => onClick({ ...image, displaySrc: imageSrc })}
      aria-label={`View ${image.title}`}
    >
      <img
        src={imageSrc}
        alt={image.title}
        loading="lazy"
        onError={() => {
          if (!failed && imageSrc !== image.fallback) {
            setImageSrc(image.fallback);
            setFailed(true);
          }
        }}
      />

      <span className="gallery-card-overlay">
        <span className="gallery-expand-icon">
          <ExpandIcon />
        </span>
        <span className="gallery-card-title">{image.title}</span>
      </span>
    </button>
  );
}

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);
  const galleryRef = useRef(null);

  const filteredImages =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter((image) => image.category === activeCategory);

  const selectedIndex = selectedImage
    ? filteredImages.findIndex((image) => image.id === selectedImage.id)
    : -1;

  const openImage = useCallback((image) => {
    setSelectedImage(image);
  }, []);

  const showNext = useCallback(() => {
    setSelectedImage((current) => {
      if (!current || filteredImages.length === 0) return null;

      const currentIndex = filteredImages.findIndex(
        (image) => image.id === current.id
      );
      const nextIndex =
        currentIndex < 0 ? 0 : (currentIndex + 1) % filteredImages.length;
      const nextImage = filteredImages[nextIndex];

      return {
        ...nextImage,
        displaySrc: nextImage.src,
      };
    });
  }, [filteredImages]);

  const showPrevious = useCallback(() => {
    setSelectedImage((current) => {
      if (!current || filteredImages.length === 0) return null;

      const currentIndex = filteredImages.findIndex(
        (image) => image.id === current.id
      );
      const previousIndex =
        currentIndex < 0
          ? 0
          : (currentIndex - 1 + filteredImages.length) %
            filteredImages.length;
      const previousImage = filteredImages[previousIndex];

      return {
        ...previousImage,
        displaySrc: previousImage.src,
      };
    });
  }, [filteredImages]);

  useEffect(() => {
    const root = galleryRef.current;
    if (!root) return undefined;

    const targets = root.querySelectorAll(".reveal");

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      targets.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px",
      }
    );

    targets.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [activeCategory]);

  useEffect(() => {
    if (!selectedImage) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedImage(null);
      if (event.key === "ArrowRight") showNext();
      if (event.key === "ArrowLeft") showPrevious();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedImage, showNext, showPrevious]);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setSelectedImage(null);
  };

  const whatsappMessage = encodeURIComponent(
    "Hello! I would like to enquire about your Punjabi Dholwala services."
  );

  return (
    <main className="gallery-page" ref={galleryRef}>
      <style>{`
        .gallery-page {
          --gallery-navy: #101d3a;
          --gallery-orange: #f28c28;
          --gallery-cream: #fffaf2;
          --gallery-text: #252b38;
          width: 100%;
          max-width: 100%;
          min-height: 100vh;
          padding-bottom: 70px;
          overflow-x: clip;
          background: var(--gallery-cream);
          color: var(--gallery-text);
          font-family: inherit;
          isolation: isolate;
        }

        .gallery-page *,
        .gallery-page *::before,
        .gallery-page *::after {
          box-sizing: border-box;
        }

        .gallery-page button,
        .gallery-page a {
          -webkit-tap-highlight-color: transparent;
        }

        .gallery-hero {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          min-height: 310px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          padding: 75px 20px;
          text-align: center;
          color: white;
          background:
            radial-gradient(ellipse at 15% 15%, rgba(242,140,40,.22), transparent 42%),
            radial-gradient(ellipse at 90% 90%, rgba(242,140,40,.15), transparent 40%),
            var(--gallery-navy);
        }

        .gallery-hero::before,
        .gallery-hero::after {
          content: "";
          position: absolute;
          z-index: -1;
          width: 220px;
          height: 220px;
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 50%;
          animation: galleryFloat 8s ease-in-out infinite;
          pointer-events: none;
        }

        .gallery-hero::before {
          top: -100px;
          left: -60px;
          box-shadow: 0 0 0 25px rgba(255,255,255,.025),
                      0 0 0 50px rgba(255,255,255,.02);
        }

        .gallery-hero::after {
          bottom: -130px;
          right: -40px;
          animation-delay: -3s;
        }

        @keyframes galleryFloat {
          0%, 100% { transform: translate3d(0,0,0) rotate(0); }
          50% { transform: translate3d(0,-14px,0) rotate(8deg); }
        }

        .gallery-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: #ffc078;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 3px;
          text-transform: uppercase;
          margin-bottom: 17px;
          animation: heroIntro .8s ease both;
        }

        .gallery-eyebrow::before,
        .gallery-eyebrow::after {
          content: "";
          width: 24px;
          height: 2px;
          background: var(--gallery-orange);
        }

        .gallery-hero h1 {
          margin: 0;
          color: #fff;
          font-size: clamp(36px, 6vw, 64px);
          line-height: 1.08;
          font-weight: 900;
          letter-spacing: -1.8px;
          overflow-wrap: anywhere;
          animation: heroIntro .9s .08s ease both;
        }

        .gallery-hero h1 span {
          display: inline-block;
          color: var(--gallery-orange);
          animation: titleGlow 4s ease-in-out infinite;
        }

        .gallery-hero p {
          max-width: 580px;
          margin: 19px auto 0;
          color: rgba(255,255,255,.78);
          font-size: 16px;
          line-height: 1.8;
          animation: heroIntro .9s .16s ease both;
        }

        @keyframes heroIntro {
          from { opacity: 0; transform: translateY(22px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes titleGlow {
          0%, 100% { text-shadow: 0 0 0 rgba(242,140,40,0); }
          50% { text-shadow: 0 0 22px rgba(242,140,40,.3); }
        }

        .gallery-content {
          width: min(1200px, calc(100% - 40px));
          min-width: 0;
          margin: 0 auto;
          padding-top: 54px;
        }

        .gallery-intro {
          text-align: center;
          margin-bottom: 32px;
        }

        .gallery-intro h2 {
          color: var(--gallery-navy);
          font-size: clamp(25px, 4vw, 38px);
          font-weight: 900;
          margin: 0 0 12px;
          letter-spacing: -.8px;
        }

        .gallery-intro p {
          max-width: 620px;
          margin: 0 auto;
          color: #697080;
          line-height: 1.8;
          font-size: 15px;
        }

        .gallery-filters {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 10px;
          margin: 0 auto 35px;
        }

        .gallery-filter {
          appearance: none;
          border: 1px solid #e5e3df;
          border-radius: 999px;
          padding: 11px 21px;
          background: #fff;
          color: var(--gallery-navy);
          font-size: 13px;
          font-weight: 800;
          cursor: pointer;
          transition: background .25s ease, color .25s ease,
                      border-color .25s ease, transform .25s ease;
        }

        .gallery-filter:hover {
          border-color: var(--gallery-orange);
          transform: translateY(-2px);
        }

        .gallery-filter.active {
          background: var(--gallery-navy);
          color: white;
          border-color: var(--gallery-navy);
          box-shadow: 0 6px 18px rgba(16,29,58,.15);
        }

        /* Premium scroll reveal */
        .gallery-page .reveal {
          opacity: 0;
          transition:
            opacity .85s ease,
            transform .95s cubic-bezier(.2,.7,.2,1);
          transition-delay: var(--card-delay, 0ms);
          will-change: opacity, transform;
        }

        .gallery-page .reveal-left {
          transform: translate3d(-55px, 18px, 0) scale(.96);
        }

        .gallery-page .reveal-right {
          transform: translate3d(55px, 18px, 0) scale(.96);
        }

        .gallery-page .reveal-zoom {
          transform: translate3d(0, 28px, 0) scale(.88);
        }

        .gallery-page .reveal.is-visible {
          opacity: 1;
          transform: translate3d(0,0,0) scale(1);
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
          width: 100%;
          min-width: 0;
        }

        .gallery-card {
          position: relative;
          display: block;
          width: 100%;
          min-width: 0;
          aspect-ratio: 4 / 3;
          overflow: hidden;
          padding: 0;
          border: 0;
          border-radius: 17px;
          background: #e7e2d9;
          cursor: pointer;
          box-shadow: 0 7px 22px rgba(16,29,58,.08);
          text-align: left;
          isolation: isolate;
        }

        .gallery-card img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .9s cubic-bezier(.2,.7,.2,1);
        }

        .gallery-card:hover img,
        .gallery-card:focus-visible img {
          transform: scale(1.09);
        }

        .gallery-card-overlay {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 15px;
          background: linear-gradient(
            to top,
            rgba(8,15,32,.76),
            rgba(16,29,58,.05) 70%
          );
          opacity: .85;
          transition: background .35s ease, opacity .35s ease;
        }

        .gallery-card:hover .gallery-card-overlay,
        .gallery-card:focus-visible .gallery-card-overlay {
          opacity: 1;
          background: rgba(16,29,58,.45);
        }

        .gallery-expand-icon {
          display: grid;
          place-items: center;
          width: 46px;
          height: 46px;
          border-radius: 50%;
          color: white;
          background: var(--gallery-orange);
          opacity: 0;
          transform: scale(.7);
          transition: opacity .3s ease, transform .3s ease;
        }

        .gallery-card:hover .gallery-expand-icon,
        .gallery-card:focus-visible .gallery-expand-icon {
          opacity: 1;
          transform: scale(1);
        }

        .gallery-card-title {
          position: absolute;
          bottom: 15px;
          left: 14px;
          right: 14px;
          color: #fff;
          font-size: 14px;
          line-height: 1.4;
          font-weight: 800;
          text-align: left;
          opacity: 0;
          transform: translateY(8px);
          transition: opacity .3s ease, transform .3s ease;
        }

        .gallery-card:hover .gallery-card-title,
        .gallery-card:focus-visible .gallery-card-title {
          opacity: 1;
          transform: translateY(0);
        }

        .gallery-cta {
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          margin-top: 62px;
          padding: 36px 40px;
          border-radius: 22px;
          color: white;
          background:
            radial-gradient(circle at 100% 0, rgba(242,140,40,.23), transparent 40%),
            var(--gallery-navy);
        }

        .gallery-cta > div {
          min-width: 0;
        }

        .gallery-cta h2 {
          margin: 0 0 10px;
          color: white;
          font-size: clamp(22px, 3vw, 30px);
          font-weight: 900;
          line-height: 1.25;
        }

        .gallery-cta p {
          margin: 0;
          max-width: 570px;
          color: rgba(255,255,255,.75);
          font-size: 14px;
          line-height: 1.8;
        }

        .gallery-whatsapp {
          flex-shrink: 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          min-height: 48px;
          padding: 14px 22px;
          border: 0;
          border-radius: 10px;
          background: var(--gallery-orange);
          color: #fff;
          font-size: 14px;
          font-weight: 900;
          text-decoration: none;
          transition: transform .25s ease, background .25s ease;
        }

        .gallery-whatsapp:hover {
          background: #e87916;
          transform: translateY(-3px);
        }

        /* Fullscreen image viewer */
        .gallery-lightbox {
          position: fixed;
          z-index: 99999;
          inset: 0;
          width: 100%;
          height: 100%;
          height: 100dvh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 68px 76px;
          overflow: hidden;
          background: rgba(5,9,19,.97);
          animation: galleryFadeIn .22s ease both;
          overscroll-behavior: contain;
        }

        @keyframes galleryFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .gallery-lightbox-image {
          display: block;
          flex: 0 1 auto;
          width: auto;
          height: auto;
          max-width: 100%;
          max-height: calc(100dvh - 136px);
          object-fit: contain;
          border-radius: 5px;
          box-shadow: 0 15px 60px rgba(0,0,0,.35);
          animation: imageZoomIn .4s cubic-bezier(.2,.7,.2,1) both;
        }

        @keyframes imageZoomIn {
          from { opacity: .5; transform: scale(.96); }
          to { opacity: 1; transform: scale(1); }
        }

        .gallery-lightbox-close,
        .gallery-lightbox-arrow {
          position: absolute;
          z-index: 2;
          display: grid;
          place-items: center;
          flex-shrink: 0;
          border: 1px solid rgba(255,255,255,.2);
          color: white;
          background: rgba(255,255,255,.1);
          cursor: pointer;
          touch-action: manipulation;
          transition: background .2s ease, transform .2s ease;
        }

        .gallery-lightbox-close:hover,
        .gallery-lightbox-arrow:hover {
          background: var(--gallery-orange);
        }

        .gallery-lightbox-close {
          top: 16px;
          right: 16px;
          width: 46px;
          height: 46px;
          border-radius: 50%;
        }

        .gallery-lightbox-arrow {
          top: 50%;
          width: 46px;
          height: 46px;
          border-radius: 50%;
          transform: translateY(-50%);
        }

        .gallery-lightbox-arrow:hover {
          transform: translateY(-50%) scale(1.05);
        }

        .gallery-lightbox-prev { left: 16px; }
        .gallery-lightbox-next { right: 16px; }

        .gallery-lightbox-count {
          position: absolute;
          bottom: 17px;
          left: 50%;
          transform: translateX(-50%);
          color: rgba(255,255,255,.85);
          font-size: 13px;
          letter-spacing: 1px;
          font-variant-numeric: tabular-nums;
          white-space: nowrap;
        }

        @media (min-width: 1500px) {
          .gallery-content {
            width: min(1280px, calc(100% - 64px));
          }

          .gallery-grid { gap: 25px; }
        }

        @media (max-width: 900px) {
          .gallery-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 17px;
          }

          .gallery-cta { padding: 30px; }
        }

        @media (max-width: 600px) {
          .gallery-page { padding-bottom: 35px; }

          .gallery-hero {
            min-height: 255px;
            padding: 55px 18px;
          }

          .gallery-eyebrow {
            font-size: 10px;
            letter-spacing: 2px;
            margin-bottom: 14px;
          }

          .gallery-hero h1 {
            font-size: clamp(35px, 10vw, 48px);
            letter-spacing: -1px;
          }

          .gallery-hero p {
            max-width: 420px;
            margin-top: 15px;
            font-size: 14px;
            line-height: 1.7;
          }

          .gallery-content {
            width: calc(100% - 28px);
            padding-top: 36px;
          }

          .gallery-intro { margin-bottom: 24px; }

          .gallery-intro h2 {
            font-size: clamp(24px, 7vw, 30px);
            line-height: 1.2;
          }

          .gallery-intro p { font-size: 13px; }

          .gallery-filters {
            gap: 7px;
            margin-bottom: 22px;
          }

          .gallery-filter {
            padding: 9px 13px;
            font-size: 11px;
          }

          .gallery-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px;
          }

          .gallery-card {
            aspect-ratio: 1 / 1;
            border-radius: 11px;
          }

          .gallery-card-overlay { padding: 8px; }

          .gallery-expand-icon {
            width: 36px;
            height: 36px;
            opacity: 1;
            transform: scale(1);
          }

          .gallery-expand-icon svg {
            width: 18px;
            height: 18px;
          }

          .gallery-card-title {
            bottom: 8px;
            left: 8px;
            right: 8px;
            font-size: 11px;
            opacity: 1;
            transform: none;
          }

          .gallery-cta {
            flex-direction: column;
            align-items: stretch;
            gap: 20px;
            margin-top: 35px;
            padding: 24px 19px;
            border-radius: 16px;
          }

          .gallery-cta h2 { font-size: 23px; }
          .gallery-cta p { font-size: 13px; }

          .gallery-whatsapp {
            width: 100%;
            min-height: 48px;
            padding: 13px 14px;
            font-size: 13px;
          }

          .gallery-lightbox {
            padding: 58px 8px 58px;
          }

          .gallery-lightbox-image {
            max-width: 100%;
            max-height: calc(100dvh - 120px);
            border-radius: 3px;
          }

          .gallery-lightbox-close {
            top: max(10px, env(safe-area-inset-top));
            right: 10px;
            width: 40px;
            height: 40px;
          }

          .gallery-lightbox-arrow {
            top: auto;
            bottom: max(10px, env(safe-area-inset-bottom));
            width: 42px;
            height: 42px;
            transform: none;
          }

          .gallery-lightbox-arrow:hover {
            transform: scale(1.04);
          }

          .gallery-lightbox-prev { left: 12px; }
          .gallery-lightbox-next { right: 12px; }

          .gallery-lightbox-count {
            bottom: max(23px, calc(env(safe-area-inset-bottom) + 15px));
            font-size: 12px;
          }

          .gallery-page .reveal-left {
            transform: translate3d(-24px, 15px, 0) scale(.97);
          }

          .gallery-page .reveal-right {
            transform: translate3d(24px, 15px, 0) scale(.97);
          }
        }

        @media (max-width: 360px) {
          .gallery-content { width: calc(100% - 20px); }
          .gallery-grid { gap: 7px; }
          .gallery-filter { padding: 8px 10px; }
          .gallery-card-title { font-size: 10px; }
          .gallery-lightbox { padding-left: 5px; padding-right: 5px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .gallery-page *,
          .gallery-page *::before,
          .gallery-page *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
            transition-duration: .01ms !important;
            will-change: auto !important;
          }

          .gallery-page .reveal {
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

      <section className="gallery-hero">
        <div className="gallery-eyebrow">Our Moments</div>
        <h1>
          Our <span>Gallery</span>
        </h1>
        <p>
          Explore the energy, traditions, and celebrations that make every
          occasion unforgettable.
        </p>
      </section>

      <section className="gallery-content">
        <div className="gallery-intro reveal reveal-zoom">
          <h2>Celebrations in Every Frame</h2>
          <p>
            From vibrant Punjabi dhol performances to unforgettable wedding
            celebrations, explore moments filled with rhythm and joy.
          </p>
        </div>

        <div className="gallery-filters reveal reveal-zoom" aria-label="Filter gallery images">
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              className={`gallery-filter ${
                activeCategory === category ? "active" : ""
              }`}
              onClick={() => handleCategoryChange(category)}
              aria-pressed={activeCategory === category}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filteredImages.map((image, index) => (
            <GalleryImage
              key={image.id}
              image={image}
              index={index}
              onClick={openImage}
            />
          ))}
        </div>

        <section className="gallery-cta reveal reveal-zoom">
          <div>
            <h2>Make Your Celebration Unforgettable!</h2>
            <p>
              Bring the energy of Punjabi dhol and traditional wedding
              celebrations to your special occasion.
            </p>
          </div>

          <a
            className="gallery-whatsapp"
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 24 24" width="21" height="21"
              fill="currentColor" aria-hidden="true">
              <path d="M20.52 3.48A11.8 11.8 0 0 0 12.13 0C5.56 0 .21 5.34.21 11.91c0 2.1.55 4.15 1.6 5.96L.1 24l6.29-1.65a11.93 11.93 0 0 0 5.73 1.46h.01c6.57 0 11.91-5.34 11.91-11.91a11.82 11.82 0 0 0-3.52-8.42ZM12.13 21.8a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.73.98.99-3.64-.24-.37a9.84 9.84 0 0 1-1.52-5.27c0-5.48 4.46-9.94 9.93-9.94a9.87 9.87 0 0 1 7.03 2.91 9.87 9.87 0 0 1 2.91 7.03c0 5.48-4.46 9.94-9.94 9.94Zm5.45-7.44c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.31 1.27.5 1.71.64.72.23 1.38.2 1.9.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
            </svg>
            Enquire on WhatsApp
          </a>
        </section>
      </section>

      {selectedImage && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen gallery image"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedImage(null);
            }
          }}
        >
          <button
            type="button"
            className="gallery-lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close fullscreen image"
          >
            <CloseIcon />
          </button>

          <button
            type="button"
            className="gallery-lightbox-arrow gallery-lightbox-prev"
            onClick={showPrevious}
            aria-label="Previous image"
          >
            <ArrowLeftIcon />
          </button>

          <img
            key={selectedImage.id}
            className="gallery-lightbox-image"
            src={selectedImage.displaySrc || selectedImage.src}
            alt={selectedImage.title}
            onError={(event) => {
              if (event.currentTarget.src !== selectedImage.fallback) {
                event.currentTarget.src = selectedImage.fallback;
              }
            }}
          />

          <button
            type="button"
            className="gallery-lightbox-arrow gallery-lightbox-next"
            onClick={showNext}
            aria-label="Next image"
          >
            <ArrowRightIcon />
          </button>

          <div className="gallery-lightbox-count">
            {selectedIndex >= 0 ? selectedIndex + 1 : 1} / {filteredImages.length}
          </div>
        </div>
      )}
    </main>
  );
}
