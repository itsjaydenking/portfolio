function ProjectCard({ project }) {
  return (
    <article className="card project-card">
      <div className="card-topline">
        <span className="badge">{project.type}</span>
      </div>

      <h3>{project.title}</h3>
      <p className="card-description">{project.description}</p>

      <div className="tag-list" aria-label={`${project.title} tech stack`}>
        {project.stack.map((item) => (
          <span className="tag" key={item}>
            {item}
          </span>
        ))}
      </div>

      <ul className="feature-list">
        {project.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>

      {(project.liveUrl || project.githubUrl) && (
        <div className="card-actions">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer">
              View live
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer">
              View GitHub
            </a>
          )}
        </div>
      )}
    </article>
  );
}

export default ProjectCard;
