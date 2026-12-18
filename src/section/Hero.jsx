import { Link } from 'react-router-dom'
function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-zinc-950 text-zinc-100"
    >
      <p className="text-lg text-zinc-400 font-medium mb-4">
        Hello, I'm
      </p>
      <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
        Sabareesh
      </h1>
      <h2 className="text-2xl md:text-3xl font-semibold text-zinc-300 mb-6">
        Aspiring Frontend Developer
      </h2>
      <p className="max-w-2xl text-zinc-400 text-lg leading-relaxed mb-8">
        I'm a Computer Science student passionate about building
        responsive websites and user-friendly web applications.
        Currently exploring React and modern web technologies.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link to="/projects" className="px-6 py-3 rounded-lg font-medium bg-sky-400 text-zinc-950">
          View Projects
        </Link>
        <Link to="/contact" className="px-6 py-3 rounded-lg font-medium bg-sky-400 text-zinc-950">
          Contact Me
        </Link>
      </div>
    </section>
  )
}
export default Hero