import { Link } from 'react-router-dom'

function Navbar(){
    return(
        <nav className="flex justify-between items-center px-8 py-4 bg-zinc-900 text-zinc-100 border-b border-zinc-800 font-semibold text-2xl ">
            <h2>Sabareesh R</h2>
              <div className="flex gap-x-6 text-2xl font-semibold">
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/about#skills">Skills</Link>
                <Link to="/projects">Projects</Link>
                <Link to="/contact">Contact</Link>
            </div>
        </nav>
    )
}
export default Navbar