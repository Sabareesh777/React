import SectionTitle from '../components/SectionTitle'

function Skills() {
  const skills = ["HTML","CSS","JavaScript","React","Tailwind CSS"]
  return (
    <section
      id="skills"
      className="py-20 px-6 bg-gray-950 text-white"
    >
      <SectionTitle
        title="My Skills"
        subtitle="Technologies I work with"
      />
      <div className="flex flex-wrap justify-center gap-4">

        {skills.map((skill) => (
          <div
            key={skill}
            className="bg-gray-800 text-white px-6 py-3 rounded-lg"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  )
}
export default Skills