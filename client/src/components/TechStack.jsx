import { useState } from 'react'
import CellHeading from './CellHeading'

const tabs = [
  {
    id: 'data_analysis',
    label: 'Data_Analysis',
    skills: [
      {
        name: 'Power BI',
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 text-[#F2C811]">
            <path d="M12 24h-4v-8h4v8zm6 0h-4V10h4v14zm6 0h-4V0h4v24zM6 24H2v-4h4v4z" />
          </svg>
        ),
      },
      {
        name: 'Pandas',
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 text-[#150458]">
            <path d="M12 2A10 10 0 0 0 2 12a10 10 0 0 0 10 10a10 10 0 0 0 10-10A10 10 0 0 0 12 2zm1 4v3h3v2h-3v7h-2v-7H8V9h3V6h2z" />
          </svg>
        ),
      },
      {
        name: 'NumPy',
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 text-[#013243]">
            <path d="M12 2L2 7v10l10 5 10-5V7L12 2zm-1 15.5l-6-3V9.5l6 3v5zm0-7.2L5 7.3l6-3v3L6 10.3zm8 4.2l-6 3v-5l6-3v5zm0-7.2l-6-3v3l6 3v-3z" />
          </svg>
        ),
      },
      {
        name: 'Tableau',
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 text-[#E8762E]">
            <path d="M11 11V3h2v8h8v2h-8v8h-2v-8H3v-2h8z" />
          </svg>
        ),
      },
      {
        name: 'Excel / Sheets',
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 text-[#107C41]">
            <path d="M16.2 2H7.8C6.8 2 6 2.8 6 3.8v16.4c0 1 .8 1.8 1.8 1.8h8.4c1 0 1.8-.8 1.8-1.8V3.8c0-1-.8-1.8-1.8-1.8zm-1.7 15.5h-5v-1.5h5v1.5zm0-3h-5v-1.5h5v1.5zm0-3h-5v-1.5h5v1.5zm0-3h-5V7.5h5v1.5z" />
          </svg>
        ),
      },
      {
        name: 'Matplotlib',
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 text-[#11557c]">
            <path d="M3 3v18h18v-2H5V3H3zm4 12l3-4 4 4 6-8-1.5-1.5L14 11l-4-4-5 6 2 2z" />
          </svg>
        ),
      },
    ],
  },
  {
    id: 'mern',
    label: 'MERN_Stack',
    skills: [
      {
        name: 'React.js',
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 text-[#00d8ff]">
            <path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm9.32-6.52c-.66-1.12-1.9-1.92-3.48-2.22a12.78 12.78 0 0 0-7.68.86A12.78 12.78 0 0 0 2.84 9.9c-.66 1.12-.66 2.37 0 3.49.66 1.12 1.9 1.92 3.48 2.22.82.16 1.66.24 2.5.24a12.8 12.8 0 0 0 5.18-.86 12.78 12.78 0 0 0 7.32-3.78c.66-1.12.66-2.37 0-3.49l-.02-.12zm-3.48 5.7c-.52.92-1.4 1.58-2.6 1.8-2.42.48-5.06-.2-7.06-1.84a9.78 9.78 0 0 1-2.92-4.82c-.1-.58-.1-1.12 0-1.64.52-.92 1.4-1.58 2.6-1.8 2.42-.48 5.06.2 7.06 1.84a9.78 9.78 0 0 1 2.92 4.82c.1.58.1 1.12 0 1.64z" />
          </svg>
        ),
      },
      {
        name: 'Node.js',
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 text-[#68a063]">
            <path d="M12 2L2 7.5v9L12 22l10-5.5v-9L12 2zm-1 15.68l-5.5-3.02V9.16l5.5 3.02v6.5zm1-7.84l-5.5-3.02L12 3.8l5.5 3.02L12 9.84zm6.5 4.82l-5.5 3.02v-6.5l5.5-3.02v6.5z" />
          </svg>
        ),
      },
      {
        name: 'Express.js',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-12 h-12 text-white">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
          </svg>
        ),
      },
      {
        name: 'MongoDB',
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 text-[#13aa52]">
            <path d="M12 0C7.7 4.1 6 8.1 6 12c0 4.1 2.7 8.3 6 12 3.3-3.7 6-7.9 6-12 0-3.9-1.7-7.9-6-12zm.8 17.5c-.5.3-1.1.3-1.6 0v-4c.5.3 1.1.3 1.6 0v4zm0-5c-.5.3-1.1.3-1.6 0v-4c.5.3 1.1.3 1.6 0v4z" />
          </svg>
        ),
      },
    ],
  },
  {
    id: 'databases_sql',
    label: 'Databases_SQL',
    skills: [
      {
        name: 'MySQL',
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 text-[#00758f]">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14h-2v-2h2v2zm0-4h-2V7h2v5z" />
          </svg>
        ),
      },
      {
        name: 'PostgreSQL',
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 text-[#336791]">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5.7 13.3c-.3.8-.9 1.4-1.7 1.7-.8.3-1.7.3-2.5 0-.8-.3-1.4-.9-1.7-1.7v-2.6c.3-.8.9-1.4 1.7-1.7.8-.3 1.7-.3 2.5 0 .8.3 1.4.9 1.7 1.7v2.6z" />
          </svg>
        ),
      },
      {
        name: 'MongoDB Atlas',
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 text-[#4db33d]">
            <path d="M12 3c-4 0-7 3.5-7 7.5s3 7.5 7 10.5c4-3 7-6.5 7-10.5S16 3 12 3zm0 13c-1.7 0-3-1.3-3-3s1.3-3 3-3 3 1.3 3 3-1.3 3-3 3z" />
          </svg>
        ),
      },
    ],
  },
  {
    id: 'python_dev',
    label: 'Python_Dev',
    skills: [
      {
        name: 'Python 3.x',
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 text-[#3776ab]">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.5 14h-3v-1.5h3V16zm0-3h-3v-5h3v5z" />
          </svg>
        ),
      },
      {
        name: 'Scikit-Learn',
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 text-[#f7931e]">
            <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm3.3 11.5l-4.5 4.5-2.3-2.3L10 14.2l2 2 3.8-3.8z" />
          </svg>
        ),
      },
      {
        name: 'NLTK / NLP',
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 text-[#4682b4]">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4 7h-8v2h8V9zm0 4h-8v2h8v-2z" />
          </svg>
        ),
      },
    ],
  },
]

const icons = {
  data_analysis: '📊',
  mern: '⚡',
  databases_sql: '🗄️',
  python_dev: '🐍',
}

export default function TechStack() {
  const [activeTab, setActiveTab] = useState('data_analysis')
  const current = tabs.find((t) => t.id === activeTab)

  return (
    <section id="tech" className="py-24 px-6 bg-dark-surface">
      <div className="max-w-7xl mx-auto">
        <CellHeading index={4} title="SKILLS" />

        {/* Tab Switcher */}
        <div className="flex flex-wrap gap-1 mb-10 border-b border-gray-800 pb-0">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-5 py-3 text-xs font-mono tracking-wider transition-all duration-200 border-b-2 -mb-px ${
                activeTab === tab.id
                  ? 'text-accent border-accent'
                  : 'text-gray-500 border-transparent hover:text-gray-300 hover:border-gray-600'
              }`}
            >
              <span className="mr-2">{icons[tab.id]}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Grid Layout of Tools (NO PERCENTAGES) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {current.skills.map((skill, i) => (
            <div
              key={skill.name}
              className="flex flex-col items-center justify-center p-6 bg-dark-card border border-gray-800/80 hover:border-accent/40 rounded-lg hover:shadow-[0_0_20px_rgba(0,229,255,0.06)] hover:-translate-y-1 transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="mb-4 transform group-hover:scale-110 transition-transform duration-300">
                {skill.icon}
              </div>
              <span className="text-gray-300 text-xs font-mono text-center font-medium tracking-wide">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
