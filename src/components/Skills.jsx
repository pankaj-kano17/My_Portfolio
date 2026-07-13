const GROUPS = [
  {
    label: "Languages",
    items: ["C++", "JavaScript", "TypeScript", "Python", "SQL", "HTML", "CSS"],
  },
  {
    label: "Frameworks",
    items: ["React"],
  },
  {
    label: "Tooling",
    items: ["Vite", "Git", "GitHub", "VS Code", "Postman"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <p className="path-label">/skills</p>
        <h2>What I work with</h2>
        <div style={styles.grid}>
          {GROUPS.map((g) => (
            <div key={g.label}>
              <p style={styles.groupLabel}>{g.label}</p>
              <ul style={styles.list}>
                {g.items.map((item) => (
                  <li key={item} style={styles.item}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
    gap: 28,
  },
  groupLabel: {
    fontFamily: "var(--font-mono)",
    fontSize: 12.5,
    color: "var(--muted)",
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    margin: "0 0 12px",
  },
  list: { listStyle: "none", margin: 0, padding: 0 },
  item: {
    fontFamily: "var(--font-display)",
    fontSize: 15,
    padding: "6px 0",
    borderBottom: "1px solid var(--border)",
  },
};
