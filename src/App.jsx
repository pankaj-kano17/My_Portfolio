import { useState, useEffect } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Contact from "./components/Contact";

export default function App() {
  const [theme, setTheme] = useState("dark");

  // whenever theme changes, update the <html> element
  // this is what makes ALL CSS variables respond correctly
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]); // runs every time theme changes

  function toggleTheme() {
    if (theme === "light") {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  }

  return (
    <div>
      <Nav theme={theme} onToggleTheme={toggleTheme} />
      <Hero />
      <hr
        style={{
          border: "none",
          borderTop: "1px solid var(--border)",
          margin: "0 28px",
        }}
      />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Contact />
      <footer
        style={{
          textAlign: "center",
          padding: "32px 0",
          fontFamily: "var(--font-mono)",
          fontSize: 12.5,
          color: "var(--muted)",
          borderTop: "1px solid var(--border)",
        }}
      >
        built by Pankaj Kumar · {new Date().getFullYear()}
      </footer>
    </div>
  );
}
