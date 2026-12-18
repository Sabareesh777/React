import { Link } from 'react-router-dom'
import SectionTitle from '../components/SectionTitle'
import projects from '../data/projects'
import ProjectCard from '../components/ProjectCard'

function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen py-20 px-6 bg-zinc-600"
    >
      <SectionTitle
        title="My Projects"
        subtitle="Some things I've built"
      />
      <div className="grid gap-6">
        {projects.map((project) => (
          <div key={project.id} className="flex flex-col h-full bg-zinc-900 rounded-xl p-6 shadow-md">
          <ProjectCard
            key={project.id}
            title={project.title}
            description={project.description}
            technologies={project.technologies}
          />
          <Link
              to={`/projects/${project.id}`}
              className="flex items-center justify-center px-4 py-2 rounded-lg text-sm font-medium bg-sky-400 text-zinc-900 "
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