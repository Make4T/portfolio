import { ArrowUpRight, Download, FileText, Gamepad2, GitBranch } from "lucide-react";
import type { Project } from "../data/projects";

interface ProjectCardProps { project: Project; index: number; compact?: boolean }

export function ProjectCard({ project, index, compact = false }: ProjectCardProps) {
  return (
    <article className={`project-card ${compact ? "compact" : index % 2 ? "reverse" : ""}`}>
      <div className="project-visual"><img src={project.image} alt={project.imageAlt} loading="lazy" /></div>
      <div className="project-content">
        {!compact && <div className="project-index">{String(index + 1).padStart(2, "0")}</div>}
        <p className="project-category">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="project-role">{project.role}</p>
        <p>{project.description}</p>
        <ul className="tag-list" aria-label="Technologies">{project.technologies.map((tech) => <li key={tech}>{tech}</li>)}</ul>
        <details>
          <summary>View case study <ArrowUpRight size={17} aria-hidden="true" /></summary>
          <div className="case-study">
            <h4>Key systems</h4>
            <ul>{project.systems.map((system) => <li key={system}>{system}</li>)}</ul>
            <h4>Technical challenge</h4>
            <p>{project.challenge}</p>
          </div>
        </details>
        {(project.github || project.demo || project.download || project.steam || project.document) && <div className="project-links">
          {project.github && <a href={project.github} target="_blank" rel="noreferrer"><GitBranch size={16} /> GitHub</a>}
          {project.download && <a href={project.download} target="_blank" rel="noreferrer"><Download size={16} /> {project.downloadLabel ?? "Download"}</a>}
          {project.demo && <a href={project.demo} target="_blank" rel="noreferrer"><ArrowUpRight size={16} /> {project.demoLabel ?? "Demo"}</a>}
          {project.steam && <a href={project.steam} target="_blank" rel="noreferrer"><Gamepad2 size={16} /> Steam</a>}
          {project.document && <a href={project.document} target="_blank" rel="noreferrer"><FileText size={16} /> Presentation (PDF)</a>}
        </div>}
      </div>
    </article>
  );
}
