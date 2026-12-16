import { useState } from 'react'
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

function App() {
  return(
    <>
    <Navbar></Navbar>
    <Hero />
    <About />
    <Skills />
    <Projects />
    <Contact />
    </>
  )
}

export default App
