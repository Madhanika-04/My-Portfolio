import CellHeading from './CellHeading'

const projects = [
  {
    title: 'AI Healthcare Assistant',
    description:
      'An intelligent healthcare assistant leveraging NLP and machine learning to provide symptom analysis, disease prediction, and personalized health recommendations.',
    tags: ['PYTHON', 'SCIKIT', 'NLTK'],
    color: 'from-cyan-900/30 to-dark-card',
    icon: '🧠',
    link: '#',
  },
  {
    title: 'Emergency Alert System',
    description:
      'Real-time emergency alert system with GraphQL subscriptions, geolocation tracking, and instant multi-channel notification delivery at scale.',
    tags: ['MONGODB', 'GRAPHQL', 'REACT'],
    color: 'from-red-900/20 to-dark-card',
    icon: '🚨',
    link: '#',
  },
  {
    title: 'Data Analytics Dashboard',
    description:
      'High-performance analytics dashboard processing large-scale datasets with Dask parallel computing, Parquet storage, and interactive Pandas visualizations.',
    tags: ['PANDAS', 'PARQUET', 'DASK'],
    color: 'from-purple-900/20 to-dark-card',
    icon: '📊',
    link: '#',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <CellHeading index={3} title="PROJECTS" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <div
              key={i}
              className="group bg-dark-card border border-gray-800 hover:border-accent transition-all duration-300 rounded-lg overflow-hidden hover:shadow-[0_0_25px_rgba(0,229,255,0.1)] hover:-translate-y-1"
            >
              {/* Project Image Placeholder */}
              <div className={`h-44 bg-gradient-to-br ${project.color} flex items-center justify-center relative overflow-hidden border-b border-gray-800`}>
                <div className="absolute inset-0 grid-bg opacity-30" />
                <span className="text-6xl relative z-10 group-hover:scale-110 transition-transform duration-300">
                  {project.icon}
                </span>
                {/* corner accent lines */}
                <div className="absolute top-3 left-3 w-5 h-5 border-t border-l border-accent/50" />
                <div className="absolute bottom-3 right-3 w-5 h-5 border-b border-r border-accent/50" />
              </div>

              {/* Card Content */}
              <div className="p-6">
                <h3 className="text-white font-bold font-mono text-sm mb-2 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-500 text-xs leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-accent/30 text-accent text-xs px-2 py-0.5 rounded-sm font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Link */}
                <a
                  href={project.link}
                  className="text-accent text-xs font-mono tracking-wider hover:underline flex items-center gap-1 group/link"
                >
                  <span className="group-hover/link:translate-x-1 transition-transform">→</span>
                  VIEW_SOURCE
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
