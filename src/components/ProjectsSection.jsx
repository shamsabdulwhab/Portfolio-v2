import FeaturedProjectCard from "./FeaturedProjectCard.jsx";
import { featuredProjects } from "../data/projects.js";
import "./ProjectsSection.css";

export default function ProjectsSection() {
  return (
    <section id="projects" className="featured-section" aria-label="Selected work">
      <header className="collection-heading">
        <h2 className="collection-title">
          A curated collection
          <br />
          of my work
        </h2>
      </header>
      <div className="featured-grid">
        {featuredProjects.map((project) => (
          <FeaturedProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
