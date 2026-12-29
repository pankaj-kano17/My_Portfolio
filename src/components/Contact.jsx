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
              Message sent - I'll get back to you soon...
            </p>
            <button onClick={() => setSent(false)} style={styles.resetBtn}>
              Send another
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
            I’m looking for my first Full-Stack Engineer role. If you’re hiring,
            I’d like to hear from you.
          </p>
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
    flexDirection: "column",
    gap: 32,
  },
  intro: {
    maxWidth: 520,
  },
  lead: {
    margin: "12px 0 0",
    fontSize: 16,
    lineHeight: 1.6,
    color: "var(--muted)",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 20,
    maxWidth: 560,
    width: "100%",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: 500,
    color: "var(--ink-soft)",
  },
  input: {
    width: "100%",
    padding: "12px 16px",
    borderRadius: 8,
    border: "1px solid var(--border)",
    background: "var(--bg-raised)",
    color: "var(--ink)",
    fontSize: 15,
    fontFamily: "inherit",
    outline: "none",
  },
  submit: {
    alignSelf: "flex-start",
    marginTop: 4,
  },
  errorText: {
    fontSize: 14,
    color: "#ef4444",
    margin: 0,
  },
  successBox: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 12,
    padding: 24,
    border: "1px solid var(--border)",
    borderRadius: 14,
    background: "var(--bg-raised)",
  },
  successEmoji: { fontSize: 24 },
  successText: { margin: 0, color: "var(--ink-soft)" },
  resetBtn: {
    background: "none",
    border: "1px solid var(--border)",
    borderRadius: 999,
    padding: "8px 16px",
    color: "var(--ink)",
    cursor: "pointer",
  },
};
