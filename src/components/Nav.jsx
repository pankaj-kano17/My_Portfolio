import { useState, useEffect } from "react";

const LINKS = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [active, setActive] = useState("");
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    const initial = stored || (prefersDark ? "dark" : "light");
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);
  }, []);

  function toggleTheme() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  }

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header style={styles.header}>
      <div style={styles.inner} className="wrap nav-inner">
        <a href="#hero" style={styles.brand}>
          Pankaj Kanojia
          <span style={{ color: "var(--accent, #e4f96a)" }}>.</span>
        </a>

        <nav style={styles.tabs} className="nav-tabs">
          {LINKS.filter((l) => l.id !== "contact").map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className="nav-link"
              style={{
                ...styles.tab,
                color: active === l.id ? "var(--ink)" : "var(--muted)",
              }}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div style={styles.right}>
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            style={styles.toggle}
          >
            {theme === "light" ? <MoonIcon /> : <SunIcon />}
          </button>
          <a href="#contact" className="btn-primary" style={styles.cta}>
            Contact me
          </a>
        </div>
      </div>
    </header>
  );
}

function MoonIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path
        d="M21 12.4A9 9 0 1 1 11.6 3a7 7 0 0 0 9.4 9.4Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <circle cx="12" cy="12" r="4.2" />
      <path
        d="M12 2.5v2.4M12 19.1v2.4M4.2 4.2l1.7 1.7M18.1 18.1l1.7 1.7M2.5 12h2.4M19.1 12h2.4M4.2 19.8l1.7-1.7M18.1 5.9l1.7-1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

const styles = {
  header: { position: "sticky", top: 0, zIndex: 10, background: "var(--bg)" },
  inner: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: 68,
  },
  brand: { fontWeight: 700, fontSize: 18, letterSpacing: "-0.02em" },
  tabs: { display: "flex", gap: 28, fontSize: 15, fontWeight: 500 },
  tab: {
    padding: "8px 0",
    whiteSpace: "nowrap",
    transition: "color 0.2s ease",
  },
  right: { display: "flex", alignItems: "center", gap: 10 },
  toggle: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: 36,
    height: 36,
    borderRadius: "50%",
    border: "1px solid var(--border)",
    background: "transparent",
    color: "var(--ink)",
    cursor: "pointer",
  },
  cta: { padding: "8px 18px", fontSize: 14 },
};
