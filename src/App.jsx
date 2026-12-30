import Nav from "./components/Nav";
import Hero from "./components/Hero";
import SkillStrip from "./components/SkillStrip";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import About from "./components/About";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

const iconPillStyle = {
  height: 38,
  padding: "0 14px 0 11px",
  borderRadius: 999,
  border: "1px solid var(--border)",
  background: "var(--bg-raised)",
  color: "var(--ink)",
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  textDecoration: "none",
  fontSize: 13,
  fontWeight: 500,
  transition: "border-color 0.2s ease, transform 0.2s ease",
};

function MailIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M4 6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H4Zm0 2 8 5 8-5v8H4V8Z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 17.34V10.67H6.12V17.34H8.34ZM7.23 9.76C8 9.76 8.46 9.25 8.46 8.62C8.45 7.98 8 7.49 7.25 7.49C6.5 7.49 6 7.98 6 8.62C6 9.25 6.48 9.76 7.22 9.76H7.23ZM18 17.34V13.56C18 11.53 16.92 10.59 15.48 10.59C14.32 10.59 13.8 11.23 13.51 11.68V10.67H11.3C11.33 11.28 11.3 17.34 11.3 17.34H13.51V13.62C13.51 13.42 13.53 13.22 13.59 13.08C13.75 12.68 14.11 12.27 14.72 12.27C15.51 12.27 15.83 12.87 15.83 13.75V17.34H18Z" />
    </svg>
  );
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <SkillStrip />
        <Projects />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>
      <footer
        style={{
          borderTop: "1px solid var(--border)",
          padding: "32px 0",
          fontSize: 14,
          color: "var(--muted)",
        }}
      >
        <div
          className="wrap"
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
          }}
        >
          <span>© {new Date().getFullYear()} Pankaj Kumar Kanojia</span>

          <span
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 10,
              alignItems: "center",
            }}
          >
            <a href="mailto:itsaboutpankaj@gmail.com" style={iconPillStyle}>
              <MailIcon />
              <span>Email</span>
            </a>
            <a
              href="https://github.com/pankaj-kano17"
              target="_blank"
              rel="noreferrer"
              style={iconPillStyle}
            >
              <GitHubIcon />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/pankaj-kumar-kanojia-98514a258/"
              target="_blank"
              rel="noreferrer"
              style={iconPillStyle}
            >
              <LinkedInIcon />
              <span>LinkedIn</span>
            </a>
          </span>
        </div>
      </footer>
    </>
  );
}
