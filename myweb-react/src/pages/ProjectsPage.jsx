import { projects } from '../data/projects'
import './ProjectsPage.css'

function ProjectsPage() {
  return (
    <section className="projects-section section-pad" id="projects" aria-labelledby="projects-title">
      <div className="page-width">
        <div className="projects-heading">
          <div>
            <p className="section-kicker"><span>02</span> Selección personal</p>
            <h2 className="section-title" id="projects-title">Ideas que ya<br /><em>están tomando forma.</em></h2>
          </div>
          <p className="projects-intro">
            Una selección de proyectos y experimentos. Cada uno, una oportunidad
            para aprender algo nuevo y hacerlo un poco mejor.
          </p>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className={`project-visual visual-${project.visual}`}>
                <div className="visual-window">
                  <div className="window-top"><span /><span /><span /></div>
                  <div className={`${project.visual}-preview`}>
                    <span className="preview-kicker">{project.previewKicker}</span>
                    <span className="preview-display">{project.previewTitle}</span>
                    <span className="preview-pill">{project.previewAction}</span>
                  </div>
                </div>
                <span className="project-index">{project.number} / {String(projects.length).padStart(2, '0')}</span>
              </div>
              <div className="project-info">
                <div className="project-title-row">
                  <div>
                    <p className="project-category">{project.category}</p>
                    <h3>{project.name}</h3>
                  </div>
                  {project.link ? (
                    <a className="project-link" href={project.link} target="_blank" rel="noreferrer" aria-label={`Ver ${project.name}`}>↗</a>
                  ) : (
                    <span className="project-link project-link-muted" aria-hidden="true">↗</span>
                  )}
                </div>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="projects-footnote">
          ¿Tienes una idea en mente? <a href="#contact">Me encantará escucharla <span aria-hidden="true">↗</span></a>
        </p>
      </div>
    </section>
  )
}

export default ProjectsPage
