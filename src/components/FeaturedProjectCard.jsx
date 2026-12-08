import { Link } from "react-router-dom";
import ProjectImage from "./ProjectImage.jsx";
import "./FeaturedProjectCard.css";

export default function FeaturedProjectCard({ project }) {
  return (
    <Link className={`featured-card tone-${project.tone}`} to={project.href || `/work/${encodeURIComponent(project.id)}`}>
      <ProjectImage project={project} />
      <h2>{project.title}</h2>
      <p className="card-copy">{project.description}</p>
      {project.tools ? (
        <span className="tool-list">
          {project.tools.map((tool) => (
            <span className={`project-button is-${project.button || "yellow"}`} key={tool}>
              {tool}
            </span>
          ))}
        </span>
      ) : (
        <span className={`project-button is-${project.button}`}>{project.buttonLabel}</span>
      )}
    </Link>
  );
}
