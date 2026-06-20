import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import TechStack from './components/TechStack'
import Resume from './components/Resume'
import Contact from './components/Contact'

function App() {
  return (
    <div className="bg-dark text-gray-200 font-mono min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <TechStack />
        <Resume />
        <Contact />
      </main>
      <footer className="border-t border-gray-800 py-8 text-center text-gray-600 text-xs">
        <span className="text-accent font-mono font-bold">Madhanika</span>
        <span className="mx-4 text-gray-700">·</span>
        <span>Madhanika © {new Date().getFullYear()}</span>
        <span className="mx-4 text-gray-700">·</span>
        <span>Built with MERN Stack</span>
      </footer>
    </div>
  )
}

export default App
