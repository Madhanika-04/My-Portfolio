import CellHeading from './CellHeading'

const experiences = [
  {
    role: 'MERN Stack Internship with Capstone Project',
    company: 'Better Tomorrow (On-Campus)',
    duration: '1st – 19th December 2025',
    badge: 'TRAINING',
    badgeClass: 'border-accent text-accent',
    description:
      'Completed hands-on training in full-stack web development using the MERN stack. As part of the internship, developed an E-Commerce Web Application as a capstone project by implementing frontend, backend, database management, and deployment concepts.',
    additionalDescription:
      'Focused on building responsive user interfaces, creating REST APIs, integrating databases, and deploying applications using modern development tools.',
    tags: [
      'React + Vite',
      'Tailwind CSS',
      'Node.js',
      'MongoDB Atlas',
      'REST APIs',
      'Vercel',
      'Render',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-dark-surface">
      <div className="max-w-7xl mx-auto">
        <CellHeading index={2} title="INTERNSHIP_TRAINING" />

        {/* Vertical Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-accent/40 to-transparent" />

          <div className="space-y-10 pl-12">
            {experiences.map((exp, i) => (
              <div key={i} className="relative group">
                {/* Dot */}
                <div className="timeline-dot absolute -left-[2.05rem] top-6" />

                <div className="card hover:shadow-[0_0_20px_rgba(0,229,255,0.08)] transition-shadow duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
                    <div>
                      <h3 className="text-white font-bold text-base font-mono">{exp.role}</h3>
                      <p className="text-gray-500 text-xs mt-0.5">{exp.company}</p>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <span className="text-gray-600 text-xs font-mono">{exp.duration}</span>
                      <span className={`border text-xs px-2 py-0.5 font-mono tracking-wider rounded-sm ${exp.badgeClass}`}>
                        {exp.badge}
                      </span>
                    </div>
                  </div>

                  <p className="text-gray-400 text-sm leading-relaxed mb-3">{exp.description}</p>
                  {exp.additionalDescription && (
                    <p className="text-gray-400 text-sm leading-relaxed mb-4">{exp.additionalDescription}</p>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span key={tag} className="text-xs border border-gray-700/60 text-gray-500 px-2 py-0.5 rounded-sm font-mono hover:border-accent/40 hover:text-gray-300 transition-colors">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
