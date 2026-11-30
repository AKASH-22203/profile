
import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { portfolio } from "../data/portfolio";
import { imagePath } from "../data/assets";
import BrandIcon from "../components/BrandIcon";

function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(portfolio.projects.map((project) => project.category)),
  ];

  const filteredProjects =
    activeCategory === "All"
      ? portfolio.projects
      : portfolio.projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <div className="section-content">
      <header className="section-header">
        <h2>My Projects</h2>
        <span className="section-underline"></span>
      </header>

      {/* Project Category Filters */}
      <div className="project-filters">
        {categories.map((category) => (
          <button
            key={category}
            className={activeCategory === category ? "active" : ""}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <article className="project-card" key={project.title}>

            {/* Project Image */}
            <div className="project-image">
              <img
                src={imagePath(project.image)}
                alt={project.title}
                loading="lazy"
              />
            </div>

            {/* Project Information */}
            <div className="project-info">

              <span className="project-category">
                {project.category}
              </span>

              <h3 className="project-title">
                {project.title}
              </h3>

              {/* Project Description */}
              <p className="project-description">
                {project.description}
              </p>

              {/* Project Features */}
              {project.features && project.features.length > 0 && (
                <div className="project-features">

                  <h4>Key Features</h4>

                  <ul>
                    {project.features.map((feature) => (
                      <li key={feature.title}>
                        <strong>{feature.title}:</strong>{" "}
                        {feature.description}
                      </li>
                    ))}
                  </ul>

                </div>
              )}

              {/* Technologies */}
              <div className="project-tech-section">
                <h4>Technologies</h4>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              {/* Project Links */}
              <div className="project-links">

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    <BrandIcon name="github" size={18} />
                    GitHub
                  </a>
                )}

                {project.liveDemo && (
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link project-live-link"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                )}

              </div>

            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Projects;
