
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
    <main className="min-h-screen bg-zinc-950 text-white">
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <Link to="/projects" className="text-sky-400">
          Back to Projects
        </Link>
        <p className="text-sky-400">
          {project.category}
        </p>
        <h1 className="text-4xl md:text-6xl font-bold mt-4">
          {project.title}
        </h1>
        <p className="text-zinc-400 text-lg mt-6 max-w-3xl leading-relaxed">
          {project.description}
        </p>
      </section>

      <section className="px-6 py-16 bg-zinc-900">
        <div className="max-w-6xl mx-auto">
          <p className="text-sky-400 text-sm font-semibold">
            01 — OVERVIEW
          </p>
          <h2 className="text-3xl font-bold mt-4">
            About the Project
          </h2>
          <p className="text-zinc-400 mt-6 leading-8 max-w-4xl">
            {project.overview}
          </p>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <p className="text-sky-400 text-sm font-semibold">
            02 — THE PROBLEM
          </p>
          <h2 className="text-3xl font-bold mt-4">
            Problem Statement
          </h2>
          <p className="text-zinc-400 mt-6 leading-8 max-w-4xl">
            {project.problem}
          </p>
        </div>
      </section>

      <section className="px-6 py-16 bg-zinc-900">
        <div className="max-w-6xl mx-auto">
          <p className="text-sky-400 text-sm font-semibold">
            03 — OBJECTIVES
          </p>
          <h2 className="text-3xl font-bold mt-4">
            Project Objectives
          </h2>
          <div className="grid gap-4 mt-8">
            {project.objectives.map((objective, index) => (
              <div
                key={index}
                className="bg-zinc-800 p-5 rounded-xl"
              >
                <span className="text-sky-400 text-sm">
                  0{index + 1}
                </span>
                <p className="text-zinc-300 mt-2">
                  {objective}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <p className="text-sky-400 text-sm font-semibold">
            04 — FEATURES
          </p>
          <h2 className="text-3xl font-bold mt-4">
            Key Features
          </h2>
          <div className="grid gap-6 mt-8">
            {project.features.map((feature, index) => (
              <div
                key={index}
                className="border border-zinc-800 p-6 rounded-xl"
              >
                <h3 className="text-xl font-semibold">
                  {feature.title}
                </h3>
                <p className="text-zinc-400 mt-3 leading-7">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 bg-zinc-900">
        <div className="max-w-6xl mx-auto">
          <p className="text-sky-400 text-sm font-semibold">
            05 — TECHNOLOGY
          </p>
          <h2 className="text-3xl font-bold mt-4">
            Technologies Used
          </h2>
          <div className="flex flex-wrap gap-3 mt-8">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="bg-zinc-800 border border-zinc-700 px-5 py-3 rounded-lg text-zinc-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <p className="text-sky-400 text-sm font-semibold">
            06 — MY CONTRIBUTION
          </p>
          <h2 className="text-3xl font-bold mt-4">
            My Role
          </h2>
          <p className="text-zinc-400 mt-6 leading-8 max-w-4xl">
            {project.myRole}
          </p>
        </div>
      </section>

      <section className="px-6 py-16 bg-zinc-900">
        <div className="max-w-6xl mx-auto">
          <p className="text-sky-400 text-sm font-semibold">
            07 — DEVELOPMENT
          </p>
          <h2 className="text-3xl font-bold mt-4">
            Challenges & Solutions
          </h2>
          <div className="space-y-6 mt-8">
            {project.challenges.map((challenge, index) => (
              <div key={index} className='pl'>
                <h3 className="text-xl font-semibold">
                  {challenge.title}
                </h3>
                <p className="text-zinc-400 mt-2 leading-7">
                  {challenge.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <p className="text-sky-400 text-sm font-semibold">
            08 — TAKEAWAYS
          </p>
          <h2 className="text-3xl font-bold mt-4">
            What I Learned
          </h2>
          <p className="text-zinc-400 mt-6 leading-8 max-w-4xl">
            {project.learning}
          </p>
          <Link
            to="/projects"
            className="inline-block mt-10 bg-sky-400 text-black px-6 py-3 rounded-lg font-semibold"
          >
            Explore More Projects
          </Link>
        </div>
      </section>
    </main>
  )
}
export default ProjectDetails