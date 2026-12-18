import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { useContext } from 'react'
import { ThemeContext } from './context/ThemeContext'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Navbar from './components/Navbar'
import Hero from './section/Hero'
import About from './section/About'
import SectionTitle from './components/SectionTitle'
import Skills from './section/Skills'
import Projects from './section/Projects'
import Contact from './section/Contact'
import ProjectDetails from './pages/ProjectDetails'

function App() {
  const { theme } = useContext(ThemeContext)
  return (
    <>
      <div data-theme={theme}>
      <Navbar />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route
          path="/about"
          element={
            <>
              <About />
              <Skills />
            </>
          }
        />
        <Route path="/projects" element={<Projects />} />
        <Route
          path="/projects/:id"
          element={<ProjectDetails />}
        />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      </div>
    </>
  )
}
export default App