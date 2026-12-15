
function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-purple-400"
    >
      <p className="text-lg text-slate-700 font-medium mb-4">
        Hello, I'm
      </p>
      <h1 className="text-5xl md:text-7xl font-bold mb-4">
        Sabareesh
      </h1>
      <h2 className="text-2xl md:text-3xl font-semibold text-white mb-6">
        Aspiring Frontend Developer
      </h2>
      <p className="max-w-2xl text-white text-lg leading-relaxed mb-8">
        I'm a Computer Science student passionate about building
        responsive websites and user-friendly web applications.
        Currently exploring React and modern web technologies.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <a
          href="#projects"
          className="bg-sky-300  text-white px-6 py-3 rounded-lg transition-colors"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="border border-sky-500 px-6 py-3 rounded-lg transition-colors"
        >
          Contact Me
        </a>
      </div>
    </section>
  )
}
export default Hero