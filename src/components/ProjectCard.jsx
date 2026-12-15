
function ProjectCard({ title, description, technologies }) {
  return (
    <div className="bg-gray-800 p-6 rounded-xl">
      <h3 className="text-2xl font-bold text-white mb-3">
        {title}
      </h3>
      <p className="text-gray-400 mb-4">
        {description}
      </p>
      <div className="flex flex-wrap gap-2">
        {technologies.map((tech) => (
          <span
            key={tech}
            className="bg-gray-700 text-blue-300 px-3 py-1 rounded-full text-sm"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  )
}
export default ProjectCard