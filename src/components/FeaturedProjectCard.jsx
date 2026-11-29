import { Link } from "react-router-dom";
import ProjectImage from "./ProjectImage.jsx";
import "./FeaturedProjectCard.css";

export default function FeaturedProjectCard({ project }) {
  return (
    <Link className={`featured-card tone-${project.tone}`} to={project.href || "/work/okeej"}>
      <ProjectImage project={project} />
      <h2>{project.title}</h2>
      <p className="card-copy">{project.description}</p>
      <span className={`project-button is-${project.button}`}>{project.buttonLabel}</span>
    </Link>
  );
}
