import FeaturedProjectCard from "./FeaturedProjectCard.jsx";
import { featuredProjects } from "../data/projects.js";
import "./ProjectsSection.css";

const rows = [];
for (let index = 0; index < featuredProjects.length; index += 3) {
  rows.push(featuredProjects.slice(index, index + 3));
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="featured-section" aria-label="Selected work">
      <header className="collection-heading">
        <h2 className="collection-title">A curated collection of my work</h2>
      </header>
      <div className="featured-grid">
        {rows.map((row) => (
          <div className="featured-row" key={row[0].id}>
            {row.map((project) => (
              <FeaturedProjectCard key={project.id} project={project} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
