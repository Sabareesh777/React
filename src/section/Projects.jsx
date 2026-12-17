import { Link } from 'react-router-dom'
import SectionTitle from '../components/SectionTitle'
import projects from '../data/projects'
import ProjectCard from '../components/ProjectCard'

function Projects() {
  return (
    <section
      id="projects"
      className="py-20 px-6 bg-zinc-600"
    >
      <SectionTitle
        title="My Projects"
        subtitle="Some things I've built"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div key={project.id}>
          <ProjectCard
            key={project.id}
            title={project.title}
            description={project.description}
            technologies={project.technologies}
          />
          <Link
              to={`/projects/${project.id}`}
              className="inline-block mt-3 text-white underline"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}
export default Projects