const ENTRIES = [
  {
    range: "Jan 2026 – May 2026",
    title: "Frontend Developer Intern",
    org: "Infosys Springboard",
    points: [
      "Built dashboard and opportunity management features for WasteZero with React.js and Tailwind CSS.",
      "Developed reusable components and integrated RESTful APIs.",
      "Improved UI performance and user experience through code reviews and bug fixes.",
      "Collaborated with the team using Git in an Agile workflow.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <h2>Experience</h2>
        <div style={styles.list}>
          {ENTRIES.map((e) => (
            <article key={e.title + e.org} style={styles.card}>
              <h3 style={styles.title}>{e.title}</h3>
              <p style={styles.meta}>
                {e.org}, {e.range}
              </p>
              <ul style={styles.points}>
                {e.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const styles = {
  list: { display: "flex", flexDirection: "column", gap: 20 },
  card: {
    border: "1px solid var(--border)",
    borderRadius: 14,
    background: "var(--bg-raised)",
    padding: "24px clamp(18px, 4vw, 32px)",
  },
  title: { fontSize: 22, fontWeight: 600, margin: "0 0 4px" },
  meta: { fontSize: 15, color: "var(--muted)", margin: "0 0 16px" },
  points: {
    margin: 0,
    paddingLeft: 18,
    display: "flex",
    flexDirection: "column",
    gap: 8,
    lineHeight: 1.6,
    color: "var(--ink-soft)",
  },
};
