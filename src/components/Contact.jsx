import { useState } from "react";

const FORMSPREE_URL = "https://formspree.io/f/xpqgewaq";

export default function Contact() {
  // form holds what the user is typing
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  // these three control what the UI shows
  const [loading, setLoading] = useState(false); // true while waiting for Formspree
  const [sent, setSent] = useState(false); // true after success
  const [error, setError] = useState(false); // true if something went wrong

  // runs on every keystroke — updates just the field that changed
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // runs when the form is submitted
  async function handleSubmit(e) {
    e.preventDefault(); // stops the browser from reloading the page

    setLoading(true); // show "sending..." on the button
    setError(false); // clear any previous error

    try {
      const response = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form), // send form data as JSON to Formspree
      });

      if (response.ok) {
        // Formspree accepted it — show thank you message
        setSent(true);
        setForm({ name: "", email: "", message: "" }); // clear the form
      } else {
        // Formspree returned an error (e.g. wrong URL, limit reached)
        setError(true);
      }
    } catch (err) {
      // network failed — no internet, or Formspree is down
      setError(true);
    }

    setLoading(false); // remove "sending..." from button
  }

  // ── after successful send, show this instead of the form ──
  if (sent) {
    return (
      <section id="contact" className="section">
        <div className="wrap">
          <p className="path-label">/contact</p>
          <h2>Let's talk</h2>
          <div style={styles.successBox}>
            <span style={styles.successEmoji}>✓</span>
            <p style={styles.successText}>
              Message sent — I'll get back to you soon.
            </p>
            <button onClick={() => setSent(false)} style={styles.resetBtn}>
              send another
            </button>
          </div>
        </div>
      </section>
    );
  }

  // ── default: show the form ──
  return (
    <section id="contact" className="section">
      <div className="wrap" style={styles.layout}>
        <div style={styles.intro}>
          <h2>Let’s talk</h2>
          <p style={styles.lead}>
            I’m looking for my first frontend developer role. If you’re hiring,
            I’d like to hear from you.
          </p>
          <div style={styles.socials}>
            <a href="mailto:itsaboutpankaj@gmail.com">
              itsaboutpankaj@gmail.com
            </a>
            <a
              href="https://github.com/pankaj-kano17"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/pankaj-kumar-kanojia-98514a258/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label} htmlFor="name">
              Name
            </label>
            <input
              style={styles.input}
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              required
            />
          </div>
          <div style={styles.field}>
            <label style={styles.label} htmlFor="email">
              Email
            </label>
            <input
              style={styles.input}
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </div>
          <div style={styles.field}>
            <label style={styles.label} htmlFor="message">
              Message
            </label>
            <textarea
              style={{ ...styles.input, height: 130, resize: "vertical" }}
              id="message"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="What’s on your mind?"
              required
            />
          </div>

          {error && (
            <p style={styles.errorText}>
              Your message wasn’t sent. Email me at{" "}
              <a href="mailto:itsaboutpankaj@gmail.com">
                itsaboutpankaj@gmail.com
              </a>
            </p>
          )}

          <button
            type="submit"
            className="btn-primary"
            disabled={loading}
            style={{ ...styles.submit, opacity: loading ? 0.6 : 1 }}
          >
            {loading ? "Sending..." : "Send message"}
          </button>
        </form>
      </div>
    </section>
  );
}

const styles = {
  layout: {
    display: "flex",
    flexWrap: "wrap",
    gap: 40,
    alignItems: "flex-start",
  },
  intro: { flex: "1 1 280px" },
  lead: {
    fontSize: 18,
    lineHeight: 1.6,
    color: "var(--muted)",
    margin: "-16px 0 28px",
  },
  socials: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
    fontWeight: 500,
  },
  form: {
    flex: "1 1 360px",
    display: "flex",
    flexDirection: "column",
    gap: 18,
    padding: 24,
    border: "1px solid var(--border)",
    borderRadius: 14,
    background: "var(--bg-raised)",
  },
  input: {
    font: "400 15px var(--font-body)",
    padding: "12px 14px",
    border: "1px solid var(--border)",
    borderRadius: 8,
    background: "var(--bg)",
    color: "var(--ink)",
  },
  submit: { alignSelf: "flex-start" },
};
