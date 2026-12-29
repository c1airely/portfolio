import './ProjectCard.css'

function ProjectCard({ project, layout }) {
  return (
    <a id={project.href.slice(1)} className={`project-card project-card--${layout}`} href={project.href}>
      <div className="project-card__image-placeholder" aria-label="Project image placeholder" />
      <div className="project-card__details">
        <p className="project-card__title">{project.title}</p>
        <p className="project-card__date">{project.date}</p>
        <p className="project-card__figure">{project.figure}</p>
      </div>
    </a>
  )
}

export default ProjectCard
