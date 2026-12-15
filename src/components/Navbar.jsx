function Navbar(){
    return(
        <nav className="flex justify-between items-center px-8 py-4 bg-sky-300 text-white font-semibold text-2xl ">
            <h2>Sabareesh R</h2>
              <div className="flex gap-x-6 text-2xl font-semibold">
                <a href="#home">Home</a>
                <a href="#about">About</a>
                <a href="#skills">Skills</a>
                <a href="#contact">Contact</a>
                <a href="#projects">Project</a>
            </div>
        </nav>
    )
}
export default Navbar