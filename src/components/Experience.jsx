const ENTRIES = [
  {
    range: "Jan 2026 - May 2026",
    title: "Full Stack Developer Intern",
    org: "Infosys Springboard · Remote",
    points: [
      "Contributed to WasteZero, a waste management platform, using React.js and Tailwind CSS.",
      "Built dashboard and opportunity management features.",
      "Developed reusable components and integrated RESTful APIs.",
      "Fixed bugs and took part in code reviews, using Git in an Agile team.",
    ],
    stack: ["React", "Node.js", "MongoDB", "Express.js"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <h2>Experience</h2>
        {ENTRIES.map((e) => (
          <article key={e.title + e.org} className="xp-row">
            <p className="xp-date">{e.range}</p>
            <div>
              <h3 className="xp-title">{e.title}</h3>
              <p className="xp-org">{e.org}</p>
              <ul className="xp-points">
                {e.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="xp-stack">
                {e.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>{" "}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
