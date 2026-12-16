import SectionTitle from "../components/SectionTitle"

function About() {
  return (
    <section
      id="about"
      className="py-20 px-6 bg-zinc-800 text-white"
    >
      <SectionTitle
        title="About Me"
        subtitle="Get to know me"
      />
      <div className="max-w-3xl mx-auto text-center">

        <p className="text-gray-300 text-lg leading-relaxed">
          I'm a Computer Science student interested in
          frontend development and building modern web
          applications. I enjoy learning new technologies
          and improving my programming skills.
        </p>

        <p className="text-gray-400 mt-5">
          Currently learning React, JavaScript and
          modern frontend development.
        </p>

      </div>
    </section>
  )
}

export default About
