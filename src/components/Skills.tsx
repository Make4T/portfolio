import { skillCategories } from "../data/skills";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <SectionHeading eyebrow="04 / Technical toolkit" title="Tools chosen for the system." description="Hands-on experience across data and databases, backend services, multiplayer systems, game engines and embedded hardware." />
        <div className="skills-grid">{skillCategories.map((category) => <article className="skill-card" key={category.title}><h3>{category.title}</h3><ul>{category.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></article>)}</div>
      </div>
    </section>
  );
}
