import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiTailwindcss,
  SiCplusplus,
  SiPython,
  SiGit,
  SiPostman,
} from "react-icons/si";
import { FaHtml5, FaCss3Alt } from "react-icons/fa6";
import { TbPlugConnected, TbDatabase } from "react-icons/tb";

const SKILLS = [
  ["JavaScript", SiJavascript, "#F7DF1E"],
  ["React", SiReact, "#61DAFB"],
  ["TypeScript", SiTypescript, "#3178C6"],
  ["Node.js", SiNodedotjs, "#5FA04E"],
  ["MongoDB", SiMongodb, "#47A248"],
  ["C++", SiCplusplus, "#659AD2"],
  ["Python", SiPython, "#3776AB"],
  ["Tailwind CSS", SiTailwindcss, "#06B6D4"],
  ["HTML", FaHtml5, "#E34F26"],
  ["CSS", FaCss3Alt, "#1572B6"],
  ["WebSockets", TbPlugConnected, "var(--accent)"],
  ["SQL", TbDatabase, "var(--accent)"],
  ["Git", SiGit, "#F05032"],
  ["Postman", SiPostman, "#FF6C37"],
];
export default function SkillStrip() {
  return (
    <div className="wrap">
      <div className="strip" aria-label="Skills">
        <div className="strip-track">
          {[false, true].map((copy) => (
            <ul key={String(copy)} className="strip-list" aria-hidden={copy}>
              {SKILLS.map(([name, Icon, color]) => (
                <li key={name}>
                  <Icon aria-hidden="true" size={18} color={color} />
                  {name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
