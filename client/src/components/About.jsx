import { useEffect, useRef, useState } from 'react'
import CellHeading from './CellHeading'

const stats = [
  { label: 'Internship Training', value: 2, prefix: '0', suffix: '' },
  { label: 'LeetCode Problems', value: 246, prefix: '', suffix: '+' },
  { label: 'Projects', value: 5, prefix: '', suffix: '+' },
]

function CountUp({ target, prefix, suffix, running }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!running) return
    let start = 0
    const duration = 1800
    const step = Math.max(1, Math.ceil(target / (duration / 16)))
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(start)
      }
    }, 16)
    return () => clearInterval(timer)
  }, [running, target])

  return (
    <span className="text-4xl font-bold text-accent glow-text font-mono">
      {prefix}{count}{suffix}
    </span>
  )
}

export default function About() {
  const sectionRef = useRef(null)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setRunning(true) },
      { threshold: 0.3 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <CellHeading index={1} title="ABOUT_ME" />

        {/* Two Column Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">

          {/* Academic Journey */}
          <div className="card group">
            <p className="text-accent text-xs tracking-widest mb-4 font-mono">// ACADEMIC_JOURNEY</p>
            <p className="text-gray-400 text-sm leading-relaxed mb-3">
              Currently pursuing a B.E. in Computer Science Engineering at Sri Eshwar College of Engineering. I have a strong foundation in problem-solving, data analysis, and software development, with a continuous interest in building practical technology solutions.
            </p>
            <p className="text-gray-500 text-xs leading-relaxed mb-5">
              My journey focuses on learning, experimenting, and applying concepts through hands-on training, coding practice, and real-world projects.
            </p>
            <div className="flex items-center gap-3 border-l-2 border-accent pl-4">
              <div>
                <p className="text-white text-xs font-semibold font-mono">B.E. Computer Science</p>
                <p className="text-gray-500 text-xs mt-0.5">Sri Eshwar College of Engineering</p>
              </div>
            </div>
          </div>

          {/* Current Focus */}
          <div className="card group">
            <p className="text-accent text-xs tracking-widest mb-4 font-mono">// CURRENT_FOCUS</p>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Exploring Data Analytics, Data Engineering, AI, and Full-Stack Development while strengthening my technical skills and building solutions that create meaningful impact.
            </p>
            <div className="flex flex-wrap gap-2">
              {['Problem Solver', 'Data Enthusiast', 'Builder'].map((tag) => (
                <span
                  key={tag}
                  className="text-xs border border-accent/40 text-accent px-3 py-1 rounded-sm font-mono hover:bg-accent/10 transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Stat Counters */}
        <div className="grid grid-cols-3 gap-6 border border-gray-800 rounded-lg p-8 bg-dark-surface relative overflow-hidden">
          <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />
          {stats.map((stat) => (
            <div key={stat.label} className="text-center relative z-10">
              <CountUp
                target={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
                running={running}
              />
              <p className="text-gray-500 text-xs tracking-widest mt-2 font-mono uppercase leading-relaxed">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
