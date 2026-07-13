export default function Hero() {
  return (
    <section id="hero" style={styles.section}>
      {/* "Hi, my name is" */}
      <p style={styles.greeting}>Hi, my name is</p>

      {/* Big name */}
      <h1 style={styles.name}>Pankaj.</h1>

      {/* Subtitle line — muted, large */}
      <h2 style={styles.subtitle}>I build things for the web.</h2>

      {/* Short description paragraph */}
      <p style={styles.desc}>
        I'm a frontend developer focused on building responsive, accessible web
        apps with React - writing clean code and caring about the details that
        make an interface feel right.
      </p>

      {/* Icon-only social buttons */}
      <div style={styles.iconRow}>
        <a
          href="https://www.linkedin.com/in/pankaj-kumar-kanojia-98514a258/"
          target="_blank"
          rel="noreferrer"
          style={styles.iconBtn}
          title="LinkedIn"
        >
          <LinkedinIcon />
        </a>
        <a
          href="https://github.com/pankaj-kano17"
          target="_blank"
          rel="noreferrer"
          style={styles.iconBtn}
          title="GitHub"
        >
          <GithubIcon />
        </a>
        {/* <a
          href="mailto:itsaboutpankaj@gmail.com"
          style={styles.iconBtn}
          title="Email"
        >
          <MailIcon />
        </a> */}
        {/* <a
          href="/resume.pdf"
          download
          style={styles.iconBtn}
          title="Download Resume"
        >
          <ResumeIcon />
        </a> */}
      </div>
    </section>
  );
}

/* ── Icons ── */
function LinkedinIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452H16.89v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a1.98 1.98 0 0 1-1.977-1.98 1.98 1.98 0 0 1 1.977-1.978 1.98 1.98 0 0 1 1.978 1.977 1.98 1.98 0 0 1-1.978 1.981zm1.706 13.019H3.63V9h3.414v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.74.54 1.5 0 1.08-.01 1.95-.01 2.22 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

// function MailIcon() {
//   return (
//     <svg
//       width="20"
//       height="20"
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="1.8"
//     >
//       <rect x="2" y="4" width="20" height="16" rx="2" />
//       <path d="M2 7l10 7 10-7" strokeLinecap="round" />
//     </svg>
//   );
// }

// function ResumeIcon() {
//   return (
//     <svg
//       width="20"
//       height="20"
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="1.8"
//     >
//       <path
//         d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
//         strokeLinecap="round"
//         strokeLinejoin="round"
//       />
//       <path
//         d="M14 2v6h6M16 13H8M16 17H8M10 9H8"
//         strokeLinecap="round"
//         strokeLinejoin="round"
//       />
//     </svg>
//   );
// }

/* ── Styles ── */
const styles = {
  section: {
    minHeight: "92vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    padding: "0 28px",
  },
  greeting: {
    fontFamily: "var(--font-mono)",
    fontSize: 16,
    color: "var(--muted)",
    margin: "0 0 12px",
    letterSpacing: "0.02em",
  },
  name: {
    fontFamily: "var(--font-display)",
    fontSize: "clamp(64px, 12vw, 110px)",
    fontWeight: 700,
    margin: "0 0 10px",
    color: "var(--ink)",
    lineHeight: 1.05,
    letterSpacing: "-2px",
  },
  subtitle: {
    fontFamily: "var(--font-display)",
    fontSize: "clamp(28px, 5vw, 52px)",
    fontWeight: 600,
    color: "var(--ink-soft)",
    margin: "0 0 28px",
    letterSpacing: "-1px",
  },
  desc: {
    fontFamily: "var(--font-body)",
    fontSize: 17,
    lineHeight: 1.7,
    color: "var(--muted)",
    maxWidth: 520,
    margin: "0 0 44px",
  },
  iconRow: {
    display: "flex",
    gap: 14,
  },
  iconBtn: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: 48,
    height: 48,
    borderRadius: 10,
    border: "1px solid var(--border)",
    background: "var(--bg-raised)",
    color: "var(--ink-soft)",
  },
};
