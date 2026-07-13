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
      <div className="wrap">
        <p className="path-label">/contact</p>
        <h2>Let's talk</h2>
        <p style={styles.lead}>
          Have a project in mind or just want to say hi? My inbox is open.
        </p>

        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Name field */}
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

          {/* Email field */}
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

          {/* Message field */}
          <div style={styles.field}>
            <label style={styles.label} htmlFor="message">
              Message
            </label>
            <textarea
              style={{ ...styles.input, height: 120, resize: "vertical" }}
              id="message"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="What's on your mind?"
              required
            />
          </div>

          {/* Error message — only shows if error is true */}
          {error && (
            <p style={styles.errorText}>
              Something went wrong. Try emailing me directly at{" "}
              <a href="mailto:itsaboutpankaj@gmail.com">hello@pankaj</a>
            </p>
          )}

          {/* Submit button — shows "sending..." while loading */}
          <button
            type="submit"
            style={{
              ...styles.submit,
              opacity: loading ? 0.6 : 1,
              cursor: loading ? "not-allowed" : "pointer",
            }}
            disabled={loading}
          >
            {loading ? "sending..." : "send message"}
          </button>
        </form>

        {/* Social links
        <div style={styles.socials}>
          <a href="mailto:itsaboutpankaj@gmail.com">hello@pankaj</a>
          <span style={styles.dot}>·</span>
          <a
            href="https://github.com/pankaj-kano17"
            target="_blank"
            rel="noreferrer"
          >
            github
          </a>
          <span style={styles.dot}>·</span>
          <a
            href="https://www.linkedin.com/in/pankaj-kumar-kanojia-98514a258/"
            target="_blank"
            rel="noreferrer"
          >
            linkedin
          </a>
        </div> */}
      </div>
    </section>
  );
}

const styles = {
  lead: {
    fontFamily: "var(--font-display)",
    fontSize: 15.5,
    color: "var(--ink-soft)",
    margin: "-24px 0 32px",
  },
  form: {
    fontFamily: "var(--font-display)",
    display: "flex",
    flexDirection: "column",
    gap: 18,
    maxWidth: 480,
  },
  field: {
    fontFamily: "var(--font-display)",
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  label: {
    fontFamily: "var(--font-display)",
    fontSize: 12.5,
    color: "var(--muted)",
  },
  input: {
    fontFamily: "var(--font-display)",
    fontSize: 15,
    padding: "10px 12px",
    border: "1px solid var(--border)",
    borderRadius: 6,
    background: "var(--bg-raised)",
    color: "var(--ink)",
    outline: "none",
  },
  errorText: {
    fontSize: 14,
    color: "#cc0000",
    margin: 0,
  },
  submit: {
    alignSelf: "flex-start",
    fontFamily: "var(--font-display)",
    fontSize: 14,
    background: "var(--ink)",
    color: "var(--bg)",
    padding: "12px 22px",
    borderRadius: 6,
    border: "none",
    marginTop: 4,
  },
  successBox: {
    fontFamily: "var(--font-display)",
    display: "flex",
    flexDirection: "column",
    gap: 12,
    maxWidth: 400,
    padding: "28px 24px",
    border: "1px solid var(--border)",
    borderRadius: 10,
    background: "var(--bg-raised)",
  },
  successEmoji: {
    fontSize: 22,
    color: "var(--ink)",
    fontFamily: "var(--font-mono)",
  },
  successText: {
    fontSize: 15.5,
    color: "var(--ink-soft)",
    margin: 0,
  },
  resetBtn: {
    alignSelf: "flex-start",
    fontFamily: "var(--font-mono)",
    fontSize: 13,
    background: "none",
    border: "1px solid var(--border)",
    borderRadius: 6,
    padding: "8px 14px",
    cursor: "pointer",
    color: "var(--ink)",
  },
  // socials: {
  //   display: "flex",
  //   alignItems: "center",
  //   gap: 10,
  //   marginTop: 44,
  //   fontFamily: "var(--font-mono)",
  //   fontSize: 13.5,
  //   color: "var(--ink-soft)",
  // },
  // dot: { color: "var(--border)" },
};
