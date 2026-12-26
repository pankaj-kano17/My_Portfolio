// import { BiFontColor } from "react-icons/bi";
// import aboutPic from "../assets/aboutphoto.png";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <h2>About me</h2>
        <p style={styles.para}>
          I’m a developer who builds responsive web applications with{" "}
          <span style={styles.strong}>React, Node.js and MongoDB</span>. I enjoy
          turning ideas into interfaces that are clear, accessible and easy to
          use.
        </p>
        <p style={styles.para}>
          As a Frontend Developer Intern at Infosys Springboard, I built
          dashboard and opportunity management features for WasteZero, a waste
          management platform. My projects also include CampusConnect, an event
          management platform with role-based administration.
        </p>
        <p style={styles.para}>
          I’m looking for my first full-time developer role, where I can
          contribute to real products, learn from experienced engineers and keep
          improving.
        </p>
      </div>
    </section>
  );
}

const styles = {
  para: {
    fontSize: "clamp(18px, 2.4vw, 22px)",
    lineHeight: 1.65,
    color: "var(--muted)",
    maxWidth: 720,
    margin: "0 0 18px",
  },
  strong: { color: "var(--ink)" },
};
