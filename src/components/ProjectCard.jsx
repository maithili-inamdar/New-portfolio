function ProjectCard({ title, description, image, link }) {
  return (
    <a href={link} className="project-card">
      {image && <img src={image} alt={title} />}
      <h3>{title}</h3>
      <p>{description}</p>
    </a>
  )
}

export default ProjectCard
