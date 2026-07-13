import { useState, useEffect } from "react";

const LINKS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [active, setActive] = useState("about");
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
      <div style={styles.inner} className="wrap">
        <span style={styles.brand}>~/ Pankaj</span>
        <div style={styles.right}>
          <nav style={styles.tabs}>
            {LINKS.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                style={{
                  ...styles.tab,
                  color: active === l.id ? "var(--ink)" : "var(--muted)",
                  borderBottomColor:
                    active === l.id ? "var(--accent)" : "transparent",
                }}
              >
                {l.label}
              </a>
            ))}
          </nav>
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            style={styles.toggle}
          >
            {theme === "light" ? <MoonIcon /> : <SunIcon />}
          </button>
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
  header: {
    position: "sticky",
    top: 0,
    zIndex: 10,
    background: "var(--bg)",
    opacity: 0.97,
    backdropFilter: "blur(6px)",
    borderBottom: "1px solid var(--border)",
  },
  inner: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: 60,
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: 14,
  },
  brand: {
    fontFamily: "var(--font-display)",
    fontWeight: 600,
    fontSize: 16,
  },
  tabs: {
    display: "flex",
    gap: 4,
    fontFamily: "var(--font-display)",
    fontSize: 13,
  },
  tab: {
    padding: "20px 10px",
    borderBottom: "2px solid transparent",
    transition: "color 0.15s ease",
  },
  toggle: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: 32,
    height: 32,
    borderRadius: 6,
    border: "1px solid var(--border)",
    background: "var(--bg-raised)",
    color: "var(--ink)",
    cursor: "pointer",
  },
};
