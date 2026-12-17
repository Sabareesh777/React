
import { useParams, Link } from 'react-router-dom'
import projects from '../data/projects'

function ProjectDetails() {
  const { id } = useParams()
  const project = projects.find(
    (item) => item.id === Number(id)
  )
  if (!project) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white p-10">
        <h1 className="text-3xl font-bold">
          Project not found
        </h1>

        <Link to="/projects" className="text-sky-400 mt-5 inline-block">
          Back to Projects
        </Link>
      </div>
    )
  }
  return (
    <section className="min-h-screen bg-zinc-950 text-white p-10">
      <h1 className="text-4xl font-bold">
        {project.title}
      </h1>
      <p className="mt-5 text-zinc-400">
        {project.description}
      </p>
      <h2 className="text-2xl font-semibold mt-8">
        Technologies Used
      </h2>
      <div className="flex flex-wrap gap-3 mt-4">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="bg-zinc-800 px-4 py-2 rounded-lg"
          >
            {tech}
          </span>
        ))}
      </div>
      <Link
        to="/projects"
        className="inline-block mt-8 text-sky-400"
      >
        Back to Projects
      </Link>

    </section>
  )
}
export default ProjectDetails