
import React from "react";

export default function DholServicePage({
  title,
  subtitle,
  description,
  services,
  benefits,
}) {
  const phone = "919767881122";

  const message = encodeURIComponent(
    `Hello Punjabi Dholwala! I would like to enquire about ${title}.`
  );

  return (
    <div style={styles.page}>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <p style={styles.tag}>PUNJABI DHOLWALA • PUNE</p>

          <h1 style={styles.heading}>{title}</h1>

          <p style={styles.subtitle}>{subtitle}</p>

          <a
            href={`https://wa.me/${phone}?text=${message}`}
            style={styles.button}
            target="_blank"
            rel="noreferrer"
          >
            Enquire on WhatsApp
          </a>
        </div>
      </section>

      {/* Introduction */}
      <section style={styles.section}>
        <h2>{title} in Pune</h2>

        <p style={styles.description}>{description}</p>
      </section>

      {/* Services */}
      <section style={styles.sectionAlt}>
        <h2>Our Services</h2>

        <div style={styles.grid}>
          {services.map((item, index) => (
            <div style={styles.card} key={index}>
              <span style={styles.number}>
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3>{item}</h3>

              <p>
                Professional dhol performances and energetic celebrations
                tailored to your event.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section style={styles.section}>
        <h2>Why Choose Punjabi Dholwala?</h2>

        <div style={styles.grid}>
          {benefits.map((item, index) => (
            <div style={styles.benefit} key={index}>
              <h3>{item}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={styles.cta}>
        <h2>Make Your Celebration Unforgettable!</h2>

        <p>
          Bring the energy of Punjabi dhol to your special occasion.
        </p>

        <a
          href={`https://wa.me/${phone}?text=${message}`}
          style={styles.button}
          target="_blank"
          rel="noreferrer"
        >
          Book Your Dhol Players
        </a>
      </section>
    </div>
  );
}

const styles = {
  page: {
    fontFamily: "Arial, sans-serif",
    color: "#252525",
    lineHeight: 1.7,
  },

  hero: {
    minHeight: "390px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    padding: "65px 20px",
    color: "#fff",
    background: "linear-gradient(135deg, #17100b, #57220d, #a9470c)",
  },

  heroContent: {
    maxWidth: "850px",
  },

  tag: {
    color: "#ffbd60",
    fontWeight: "bold",
    letterSpacing: "3px",
  },

  heading: {
    fontSize: "clamp(32px, 5vw, 55px)",
    lineHeight: 1.2,
    margin: "18px 0",
  },

  subtitle: {
    fontSize: "18px",
  },

  button: {
    display: "inline-block",
    background: "#f36b08",
    color: "#fff",
    padding: "13px 25px",
    borderRadius: "6px",
    textDecoration: "none",
    fontWeight: "bold",
    marginTop: "18px",
  },

  section: {
    padding: "65px 8%",
    textAlign: "center",
  },

  sectionAlt: {
    padding: "65px 8%",
    textAlign: "center",
    background: "#fff8f0",
  },

  description: {
    maxWidth: "900px",
    margin: "20px auto",
    color: "#666",
    fontSize: "17px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "22px",
    marginTop: "35px",
  },

  card: {
    background: "#fff",
    padding: "25px",
    borderRadius: "10px",
    textAlign: "left",
    boxShadow: "0 4px 18px rgba(0,0,0,0.07)",
  },

  number: {
    color: "#f36b08",
    fontWeight: "bold",
  },

  benefit: {
    background: "#fff",
    padding: "25px",
    borderRadius: "8px",
    border: "1px solid #eee",
  },

  cta: {
    padding: "65px 20px",
    background: "#21140e",
    color: "#fff",
    textAlign: "center",
  },
};
