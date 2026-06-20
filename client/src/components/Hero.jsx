import { useState, useEffect } from 'react'

const TYPING_STRINGS = [
  'Aspiring Data Professional_',
  'MERN Stack Developer_',
  'GenAI Explorer_',
]

const TECH_PILLS = ['PYTHON', 'MERN_STACK', 'DATA_ENG', 'GENAI']

export default function Hero() {
  const [displayText, setDisplayText] = useState('')
  const [stringIndex, setStringIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = TYPING_STRINGS[stringIndex]
    const speed = isDeleting ? 50 : 90

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(current.slice(0, charIndex + 1))
        if (charIndex + 1 === current.length) {
          setTimeout(() => setIsDeleting(true), 1600)
        } else {
          setCharIndex((c) => c + 1)
        }
      } else {
        setDisplayText(current.slice(0, charIndex - 1))
        if (charIndex - 1 === 0) {
          setIsDeleting(false)
          setStringIndex((s) => (s + 1) % TYPING_STRINGS.length)
          setCharIndex(0)
        } else {
          setCharIndex((c) => c - 1)
        }
      }
    }, speed)

    return () => clearTimeout(timer)
  }, [charIndex, isDeleting, stringIndex])

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden scanline">
      {/* Background grid */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      {/* Accent glow blob */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-accent/3 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center w-full">
        {/* Left: Text Content */}
        <div className="animate-slide-in-left">
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-4 leading-tight glow-text">
            Madhanika
          </h1>

          {/* Typing Animation */}
          <div className="text-accent text-lg md:text-xl font-mono mb-6 h-8 flex items-center">
            <span>{displayText}</span>
            <span className="cursor-blink text-accent ml-0.5">|</span>
          </div>

          <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-md">
            Turning unstructured information into clear, actionable insights.<br /><br />
            Building the bridge between data and decisions.
          </p>

          {/* Tech Pills */}
          <div className="flex flex-wrap gap-2 mb-10">
            {TECH_PILLS.map((pill) => (
              <span
                key={pill}
                className="border border-accent/50 text-accent text-xs px-3 py-1 rounded-sm font-mono tracking-wider hover:bg-accent/10 transition-colors"
              >
                {pill}
              </span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault()
                document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="btn-filled rounded-sm tracking-widest text-xs"
            >
              VIEW_PROJECTS()
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="btn-accent rounded-sm tracking-widest text-xs"
            >
              CONTACT_ME
            </a>
          </div>
        </div>

        {/* Right: Photo */}
        <div className="flex justify-center md:justify-end animate-fade-in-up">
          <div className="flex flex-col items-center gap-6 w-full">
            {/* Photo with grid bg + corner brackets */}
            <div className="relative">
              <div className="absolute -inset-6 grid-bg rounded-sm opacity-60" />
              <div className="corner-bracket relative">
                <img
                  src="/me.jpg"
                  alt="Madhanika"
                  className="grayscale hover:grayscale-0 transition-all duration-700 w-72 h-80 object-cover object-top rounded-sm relative z-10 border border-gray-800 hover:border-accent hover:shadow-[0_0_30px_rgba(0,229,255,0.2)] transition-shadow duration-500"
                />
                <div className="absolute inset-0 bg-accent/5 hover:bg-transparent transition-all duration-500 z-20 rounded-sm pointer-events-none" />
              </div>
            </div>

            {/* Badge — centered below photo */}
            <div className="flex justify-center w-full">
              <div className="bg-dark-card border border-accent/40 px-5 py-2 text-xs font-mono inline-flex items-center gap-2">
                <span className="text-accent animate-pulse">●</span>
                <span className="text-gray-300 tracking-wider">OPEN_TO_OPPORTUNITIES</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce">
        <span className="text-gray-600 text-xs font-mono tracking-widest">SCROLL</span>
        <span className="text-accent text-lg">↓</span>
      </div>
    </section>
  )
}
