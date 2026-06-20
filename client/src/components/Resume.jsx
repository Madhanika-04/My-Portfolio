import CellHeading from './CellHeading'

const links = [
  {
    label: 'GITHUB_PROFILE',
    sub: 'github.com/Madhanika-04',
    href: 'https://github.com/Madhanika-04',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    label: 'LEETCODE_PROFILE',
    sub: 'leetcode.com/u/Madhanika_01',
    href: 'https://leetcode.com/u/Madhanika_01/',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
      </svg>
    ),
  },
  {
    label: 'HACKERRANK_PROFILE',
    sub: 'hackerrank.com/madhanika04',
    href: 'https://www.hackerrank.com/profile/madhanika04',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M24 10.222v3.556H11.758l2.946 2.945-2.515 2.515L6.027 13.07a1.511 1.511 0 0 1 0-2.138L12.19 4.77l2.515 2.515-2.946 2.945H24zM0 10.222h5.111v3.556H0v-3.556z" />
      </svg>
    ),
  },
]

export default function Resume() {
  return (
    <section id="resume" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <CellHeading index={5} title="TECH_PROFILES" />

        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Left: Profile Links */}
          <div className="space-y-4">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 card group hover:shadow-[0_0_18px_rgba(0,229,255,0.08)] no-underline"
              >
                <span className="text-gray-500 group-hover:text-accent transition-colors duration-200">
                  {link.icon}
                </span>
                <div>
                  <p className="text-white text-sm font-mono font-semibold group-hover:text-accent transition-colors">
                    {link.label}
                  </p>
                  <p className="text-gray-600 text-xs mt-0.5">{link.sub}</p>
                </div>
                <span className="ml-auto text-gray-700 group-hover:text-accent transition-colors text-lg">↗</span>
              </a>
            ))}
          </div>

          {/* Right: Download CV */}
          <div className="bg-dark-card border border-gray-800 rounded-lg p-8 text-center relative overflow-hidden">
            <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
            <div className="relative z-10">
              <div className="w-14 h-14 border border-accent/40 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="1.5" className="w-7 h-7">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m.75 12l3 3m0 0l3-3m-3 3v-6m-1.5-9H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                </svg>
              </div>
              <h3 className="text-white font-bold font-mono text-lg mb-1">DOWNLOAD_CV.EXE</h3>
              <p className="text-gray-500 text-xs mb-6 leading-relaxed">
                Contains qualifications, projects, and academic background in PDF format.
              </p>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="btn-accent inline-flex items-center gap-2 tracking-widest text-xs rounded-sm"
              >
                <span>↓</span> PULL_DATA
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
