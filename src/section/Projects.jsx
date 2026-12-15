
import SectionTitle from '../components/SectionTitle'
import ProjectCard from '../components/ProjectCard'

function Projects() {
  const projects = [
    {
      id: 1,
      title: "Sri Bhoomi Organics",
      description: "A full-stack organic products e-commerce website.",
      technologies: ["React", "Node.js", "MongoDB"]
    },
    {
      id: 2,
      title: "F6 Gym Website",
      description: "A responsive fitness studio website with membership features.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS"]
    },
    {
      id: 3,
      title: "Sign Language Glove",
      description: "An Arduino-based project for recognizing hand gestures.",
      technologies: ["Arduino", "Sensors", "Embedded C"]
    }
  ]
  return (
    <section
      id="projects"
      className="py-20 px-6 bg-gray-900"
    >
      <SectionTitle
        title="My Projects"
        subtitle="Some things I've built"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            description={project.description}
            technologies={project.technologies}
          />
        ))}
      </div>
    </section>
  )
}
export default Projects