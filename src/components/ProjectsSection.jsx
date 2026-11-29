import FeaturedProjectCard from "./FeaturedProjectCard.jsx";
import { featuredProjects } from "../data/projects.js";
import "./ProjectsSection.css";

export default function ProjectsSection() {
  return (
    <section className="featured-section" aria-label="Selected work">
      <div className="featured-grid">
        {featuredProjects.map((project) => (
          <FeaturedProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
