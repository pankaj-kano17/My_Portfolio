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
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <p className="path-label">/projects</p>
        <h2>Things I've shipped</h2>
        <div style={styles.grid}>
          {PROJECTS.map((p) => (
            <div key={p.name} className="proj-card" style={styles.card}>
              <div className="proj-thumb" style={styles.thumbWrap}>
                <img
                  src={p.image}
                  alt={`${p.name} preview`}
                  style={styles.thumb}
                />
              </div>
              <div style={styles.body}>
                <h3 style={styles.cardTitle}>{p.name}</h3>
                <p style={styles.cardDesc}>{p.desc}</p>
                <div style={styles.tagRow}>
                  {p.tags.map((t) => (
                    <span key={t} style={styles.tag}>
                      {t}
                    </span>
                  ))}
                </div>
                <div style={styles.linkRow}>
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    style={styles.link}
                  >
                    <GithubIcon /> code
                  </a>
                  <span style={styles.dot}>·</span>
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noreferrer"
                    style={styles.link}
                  >
                    <ExternalIcon /> live demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function GithubIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="currentColor"
      style={{ marginRight: 5 }}
    >
      <path
        d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38
        0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13
        -.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07
        -1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12
        0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12
        .51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.74.54 1.5
        0 1.08-.01 1.95-.01 2.22 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"
      />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      style={{ marginRight: 5 }}
    >
      <path
        d="M6 3H3a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1v-3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 2h5v5M14 2 7 9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: 18,
  },
  card: {
    display: "flex",
    flexDirection: "column",
    background: "var(--bg-raised)",
    border: "1px solid var(--border)",
    borderRadius: 10,
    overflow: "hidden",
    transition: "border-color 0.15s ease, transform 0.15s ease",
  },
  thumbWrap: {
    overflow: "hidden",
    aspectRatio: "16 / 9",
    borderBottom: "1px solid var(--border)",
  },
  thumb: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
    transition: "transform 0.25s ease",
  },
  body: {
    padding: "18px 20px 20px",
    display: "flex",
    flexDirection: "column",
    flex: 1,
  },
  cardTitle: {
    fontFamily: "var(--font-display)",
    fontSize: 18,
    fontWeight: 600,
    margin: "0 0 8px",
  },
  cardDesc: {
    fontFamily: "var(--font-display)",
    fontSize: 14.5,
    lineHeight: 1.55,
    color: "var(--ink-soft)",
    margin: 0,
  },
  tagRow: { display: "flex", flexWrap: "wrap", gap: 6, marginTop: 16 },
  tag: {
    fontFamily: "var(--font-mono)",
    fontSize: 11.5,
    color: "var(--accent)",
    background: "var(--accent-soft)",
    padding: "4px 8px",
    borderRadius: 5,
  },
  linkRow: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    marginTop: 18,
    paddingTop: 14,
    borderTop: "1px solid var(--border)",
  },
  link: {
    display: "flex",
    alignItems: "center",
    fontFamily: "var(--font-mono)",
    fontSize: 12.5,
    color: "var(--ink-soft)",
  },
  dot: { color: "var(--border)" },
};
