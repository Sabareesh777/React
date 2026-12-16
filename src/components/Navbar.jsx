function Navbar(){
    return(
        <nav className="flex justify-between items-center px-8 py-4 bg-zinc-900 text-zinc-100 border-b border-zinc-800 font-semibold text-2xl ">
            <h2>Sabareesh R</h2>
              <div className="flex gap-x-6 text-2xl font-semibold">
                <a href="#home">Home</a>
                <a href="#about">About</a>
                <a href="#skills">Skills</a>
                <a href="#projects">Project</a>
                <a href="#contact">Contact</a>
            </div>
        </nav>
    )
}
export default Navbar