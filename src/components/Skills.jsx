const GROUPS = [
  {
    label: "Languages",
    items: ["JavaScript", "TypeScript", "C++", "Python", "SQL", "HTML", "CSS"],
  },
  {
    label: "Frameworks and data",
    items: ["React", "Node.js", "Tailwind CSS", "MongoDB", "WebSockets"],
  },
  {
    label: "Tools",
    items: ["Vite", "Git", "GitHub", "VS Code", "Postman"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <h2>What I work with</h2>
        <div style={styles.grid}>
          {GROUPS.map((g) => (
            <div key={g.label} style={styles.card}>
              <h3 style={styles.groupLabel}>{g.label}</h3>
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
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: 16,
  },
  card: {
    border: "1px solid var(--border)",
    borderRadius: 14,
    background: "var(--bg-raised)",
    padding: 24,
  },
  groupLabel: { fontSize: 18, fontWeight: 600, margin: "0 0 16px" },
  list: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
  },
  item: {
    fontSize: 14,
    padding: "6px 12px",
    borderRadius: 999,
    border: "1px solid var(--border)",
  },
};
