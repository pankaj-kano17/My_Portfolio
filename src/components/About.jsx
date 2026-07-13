import { BiFontColor } from "react-icons/bi";
import aboutPic from "../assets/aboutphoto.png";

export default function About() {
  const techList = [
    "JavaScript",
    "React",
    "HTML & CSS",
    "Vite",
    "Git & GitHub",
  ];

  return (
    <section id="about" className="section">
      <div className="wrap">
        <p className="path-label">/about</p>
        <h2>About me</h2>

        <div className="about-grid" style={styles.grid}>
          {/* LEFT — text content */}
          <div>
            <p style={styles.para}>
              I'm a{" "}
              <span style={styles.highlight}>frontend developer at heart</span>{" "}
              who enjoys turning ideas into interfaces people actually enjoy
              using. My recent work focuses on building responsive web apps with
              React, writing clean component code, and caring about the small
              details that make a UI feel polished.
            </p>

            <p style={styles.para}>
              I thrive when working on{" "}
              <span style={styles.highlight}>real, usable products</span> and
              I'm always looking to improve — whether that's learning a new
              tool, reading about web performance, or just making my code easier
              to read for the next person. I'm currently open to my first
              developer role where I can grow and contribute.
            </p>

            {/* Tech list */}
            <p style={styles.techHeading}>Technologies I work with:</p>
            <ul style={styles.techGrid}>
              {techList.map((tech) => (
                <li key={tech} style={styles.techItem}>
                  <span style={styles.arrow}>→</span> {tech}
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT — photo */}
          <div className="about-photo" style={styles.photoWrap}>
            <div style={styles.photoFrame}>
              <img
                src={aboutPic}
                alt="Developer Illustration"
                style={styles.photo}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 300px",
    gap: 60,
    alignItems: "start",
  },
  para: {
    fontFamily: "var(--font-display)",
    fontSize: 16.5,
    lineHeight: 1.8,
    color: "var(--ink-soft)",
    margin: "0 0 20px",
  },
  highlight: {
    fontFamily: "var(--font-display)",
    color: "#477dfa",
    paddingBottom: 1,
  },
  techHeading: {
    fontFamily: "var(--font-mono)",
    fontSize: 12,
    color: "gray",
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    margin: "28px 0 14px",
  },
  techGrid: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "8px 24px",
  },
  techItem: {
    fontFamily: "var(--font-display)",
    fontSize: 13.5,
    color: "var(--ink-soft)",
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  arrow: {
    color: "var(--ink)",
    fontWeight: 700,
  },
  photoWrap: {
    position: "sticky",
    top: 80,
  },
  photoFrame: {
    borderRadius: 12,
    // border: "2px solid var(--border)",
    overflow: "hidden",
    aspectRatio: "4 / 5",
  },
  photo: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
    filter: "var(--illustration-filter)",
  },
};
