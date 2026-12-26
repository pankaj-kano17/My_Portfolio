import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import bankishImg from "../assets/bankish.png";
import campusConnectImg from "../assets/campusconnect.png";
import wasteZeroImg from "../assets/wastezero.png";

const PROJECTS = [
  {
    name: "CampusConnect",
    desc: "A multi-sport event and contest management platform for seamless event registration, participant management, result tracking, and role-based administration.",
    tags: ["React", "TypeScript", "WebSockets", "Node.js", "MongoDB"],
    image: campusConnectImg,
    github: "https://github.com/pankaj-kano17/CampusConnect",
    demo: "https://campus-connect-lovat-five.vercel.app/",
  },
  {
    name: "WasteZero",
    desc: "WasteZero is a community-driven waste management and donation platform that connects NGOs, volunteers, and donors to streamline resource distribution, reduce waste, and promote sustainable social impact.",
    tags: ["React", "Node.js", "MongoDB"],
    image: wasteZeroImg,
    github: "https://github.com/springboardmentor8486a/waste-zero-feb-team02",
    demo: "https://waste-zero-feb-team02.vercel.app/",
  },
  {
    name: "Bankish",
    desc: "Bankish is a modern digital banking platform that enables users to securely manage accounts, transfer funds, track transactions, and access essential banking services through an intuitive and user-friendly interface.",
    tags: ["JavaScript", "HTML", "CSS"],
    image: bankishImg,
    github: "https://github.com/pankaj-kano17/Bankish-App",
    demo: "https://bankish-web.netlify.app/",
  },
];

export default function Projects() {
  const [index, setIndex] = useState(0);
  const p = PROJECTS[index];

  return (
    <section id="projects" className="section">
      <div className="wrap">
        <h2>Things I’ve built</h2>

        <div style={styles.tabs}>
          {PROJECTS.map((item, i) => (
            <button
              key={item.name}
              onClick={() => setIndex(i)}
              aria-pressed={i === index}
              style={{
                ...styles.tab,
                background: i === index ? "var(--ink)" : "transparent",
                color: i === index ? "var(--bg)" : "var(--ink)",
              }}
            >
              {item.name}
            </button>
          ))}
        </div>

        <div style={styles.window}>
          <div style={styles.bar}>
            <span style={styles.circle} />
            <span style={styles.circle} />
            <span style={styles.circle} />
            <span style={styles.address}>{new URL(p.demo).hostname}</span>
          </div>

          <div className="proj-pane">
            <img
              src={p.image}
              alt={`${p.name} screenshot`}
              style={styles.thumb}
            />
            <div>
              <h3 style={styles.title}>{p.name}</h3>
              <p style={styles.desc}>{p.desc}</p>
              <p style={styles.tags}>{p.tags.join(", ")}</p>
              <div style={styles.links}>
                <a
                  href={p.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                  style={styles.btn}
                >
                  <ExternalLink size={16} /> Live demo
                </a>

                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  style={styles.code}
                >
                  <FaGithub size={17} /> Code
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  tabs: { display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 20 },
  tab: {
    border: "1px solid var(--border)",
    borderRadius: 999,
    padding: "9px 18px",
    font: "500 15px var(--font-body)",
    cursor: "pointer",
  },
  window: {
    border: "1px solid var(--border)",
    borderRadius: 14,
    overflow: "hidden",
    background: "var(--bg-raised)",
  },
  bar: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "12px 16px",
    borderBottom: "1px solid var(--border)",
  },
  circle: {
    width: 10,
    height: 10,
    borderRadius: "50%",
    background: "var(--border)",
  },
  address: { margin: "0 auto", fontSize: 13, color: "var(--muted)" },
  thumb: {
    width: "100%",
    display: "block",
    borderRadius: 8,
    border: "1px solid var(--border)",
  },
  title: { fontSize: 24, margin: "0 0 10px" },
  desc: { color: "var(--ink-soft)", lineHeight: 1.6, margin: "0 0 14px" },
  tags: { fontSize: 14, color: "var(--muted)", margin: "0 0 20px" },
  links: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 18 },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    padding: "10px 18px",
    fontSize: 14,
  },
  code: {
    display: "inline-flex",
    alignItems: "center",
    fontSize: 14,
    fontWeight: 500,
  },
};
