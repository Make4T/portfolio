import { useState } from "react";
import { projects, type ProjectArea } from "../data/projects";
import { ProjectCard } from "./ProjectCard";
import { SectionHeading } from "./SectionHeading";

const projectAreas: Array<ProjectArea | "All projects"> = [
  "All projects",
  "Game Development",
  "Web & Services",
  "Data & Tooling",
  "Embedded Systems",
  "Interactive Media",
];

// PROJECTS-OSIO: highlight: true -projektit näytetään isoina kortteina,
// muut kompaktissa ruudukossa. Projektit muokataan src/data/projects.ts-tiedostossa.
const featuredProjects = projects.filter((project) => project.featured);

export function Projects() {
  const [activeArea, setActiveArea] = useState<ProjectArea | "All projects">("All projects");
  const visibleProjects = activeArea === "All projects"
    ? featuredProjects
    : featuredProjects.filter((project) => project.area === activeArea);
  const highlighted = visibleProjects.filter((project) => project.highlight);
  const others = visibleProjects.filter((project) => !project.highlight);

  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <SectionHeading eyebrow="02 / Selected work" title="Featured engineering projects." description="Selected work across data tooling, databases, full stack services, multiplayer systems and game development." />
        <div className="project-controls" aria-label="Filter projects by area">
          <div className="project-filter-list" role="group" aria-label="Project areas">
            {projectAreas.map((area) => <button key={area} className={activeArea === area ? "active" : ""} type="button" aria-pressed={activeArea === area} onClick={() => setActiveArea(area)}>{area}</button>)}
          </div>
          <p aria-live="polite">Showing {visibleProjects.length} project{visibleProjects.length === 1 ? "" : "s"}</p>
        </div>
        {highlighted.length > 0 && <div className="projects-list">{highlighted.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}</div>}
        {others.length > 0 && <>
          {highlighted.length > 0 && <h3 className="more-projects-title">More projects</h3>}
          <div className="projects-grid">{others.map((project, index) => <ProjectCard key={project.title} project={project} index={index} compact />)}</div>
        </>}
      </div>
    </section>
  );
}
