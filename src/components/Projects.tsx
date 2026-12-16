import { projects, type Project } from "../data/portfolio";
import { ProjectVisual } from "./ProjectVisual";
import { Tags } from "./Tags";

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <ProjectVisual visual={project.visual} />
      <div className="project-top">
        <span className="project-type">{project.type}</span>
        <div className="project-links">
          {project.links.map(({ label, url }) => (
            <a key={url} href={url} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          ))}
        </div>
      </div>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <Tags tags={project.tags} />
    </article>
  );
}

export function Projects() {
  return (
    <section className="section wrap" id="projects">
      <div className="section-head">
        <div>
          <p className="kicker">Selected work</p>
          <h2>Projects with purpose.</h2>
        </div>
        <p className="section-intro">
          A selection of products and tools I’ve designed and built. Open a live
          project or inspect the source to see how each one works.
        </p>
      </div>
      <div className="projects">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  );
}
