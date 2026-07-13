const ENTRIES = [
  {
    range: "Jan 2026—May 2026",
    title: "Frontend developer Intern ",
    org: "Infosys Springboard",
    desc: "Contributed to the frontend development of the WasteZero web application by building scalable and responsive user interfaces with React.js and Tailwind CSS. Implemented dashboard and opportunity management features, developed reusable components, integrated RESTful APIs, optimized UI performance and user experience, participated in code reviews and bug fixing, and collaborated with the development team using Git while following Agile methodologies.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <p className="path-label">/experience</p>
        <h2>Where I've been</h2>
        <div style={styles.timeline}>
          {ENTRIES.map((e) => (
            <div key={e.title + e.org} className="exp-row" style={styles.row}>
              <span style={styles.range}>{e.range}</span>
              <div>
                <h3 style={styles.title}>{e.title}</h3>
                <p style={styles.org}>{e.org}</p>
                <p style={styles.desc}>{e.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const styles = {
  timeline: { display: "flex", flexDirection: "column", gap: 30 },
  row: { display: "grid", gridTemplateColumns: "140px 1fr", gap: 20 },
  range: {
    fontFamily: "var(--font-mono)",
    fontSize: 13,
    color: "var(--muted)",
    paddingTop: 3,
  },
  title: { fontSize: 17, fontWeight: 600, margin: "0 0 2px" },
  org: { fontSize: 14, color: "var(--accent)", margin: "0 0 8px" },
  desc: {
    fontFamily: "var(--font-display)",
    fontSize: 14.5,
    lineHeight: 1.6,
    color: "var(--ink-soft)",
    margin: 0,
  },
};
