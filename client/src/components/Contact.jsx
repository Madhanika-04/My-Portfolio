import { useState } from 'react'
import CellHeading from './CellHeading'

const initialForm = { fullName: '', email: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState(null) // null | 'loading' | 'success' | 'error'
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    setError('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.fullName,
          email: form.email,
          message: form.message,
        }),
      })

      const data = await res.json()

      if (data.success) {
        setStatus('success')
        setForm(initialForm)
      } else {
        setStatus('error')
        setError(data.message || 'Transmission failed.')
      }
    } catch (err) {
      setStatus('error')
      setError('Network error. Is the server running?')
    }
  }

  return (
    <section id="contact" className="py-24 px-6 bg-dark-surface">
      <div className="max-w-7xl mx-auto">
        <CellHeading index={6} title="UPLINK" />

        <div className="grid md:grid-cols-2 gap-14 items-start">
          {/* Left: Contact Info */}
          <div>
            <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-sm">
              Open to discussing the latest opportunities or answering any questions. Feel free to open a transmission anytime.
            </p>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <span className="text-accent mt-0.5">✉</span>
                <div>
                  <p className="text-gray-500 text-xs tracking-widest font-mono mb-0.5">// EMAIL</p>
                  <a href="mailto:madhanika04@gmail.com" className="text-gray-300 text-sm hover:text-accent transition-colors">
                    madhanika04@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-accent mt-0.5">◎</span>
                <div>
                  <p className="text-gray-500 text-xs tracking-widest font-mono mb-0.5">// LOCATION</p>
                  <p className="text-gray-300 text-sm">2/188, Anna Nagar, Myleripalayam, Coimbatore 641032</p>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="flex gap-4 mt-10">
              {[
                { href: 'https://github.com/Madhanika-04', label: 'GitHub' },
                { href: 'https://linkedin.com/', label: 'LinkedIn' },
                { href: 'https://leetcode.com/u/Madhanika_01/', label: 'LeetCode' },
                { href: 'https://www.hackerrank.com/profile/madhanika04', label: 'HackerRank' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-gray-800 hover:border-accent text-gray-500 hover:text-accent text-xs font-mono px-3 py-2 transition-all duration-200 rounded-sm"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="card">
            {status === 'success' ? (
              <div className="py-8 text-center">
                <div className="text-accent text-4xl mb-4">✓</div>
                <p className="text-accent font-mono text-sm tracking-wider mb-2">
                  &gt; PACKET_SENT_SUCCESSFULLY
                </p>
                <p className="text-gray-500 text-xs">Your message has been received. I&apos;ll get back to you soon.</p>
                <button
                  onClick={() => setStatus(null)}
                  className="mt-6 btn-accent text-xs tracking-wider rounded-sm"
                >
                  SEND_ANOTHER
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="text-xs text-gray-500 font-mono tracking-widest block mb-1.5">// FULL_NAME</label>
                  <input
                    type="text"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    required
                    placeholder="Your Name"
                    className="w-full bg-dark border border-gray-700 focus:border-accent text-gray-200 text-sm font-mono px-4 py-3 rounded-sm outline-none transition-colors placeholder:text-gray-700"
                  />
                </div>

                <div>
                  <label className="text-xs text-gray-500 font-mono tracking-widest block mb-1.5">// EMAIL</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    className="w-full bg-dark border border-gray-700 focus:border-accent text-gray-200 text-sm font-mono px-4 py-3 rounded-sm outline-none transition-colors placeholder:text-gray-700"
                  />
                </div>

                <div>
                  <label className="text-xs text-gray-500 font-mono tracking-widest block mb-1.5">// MESSAGE</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Your message..."
                    className="w-full bg-dark border border-gray-700 focus:border-accent text-gray-200 text-sm font-mono px-4 py-3 rounded-sm outline-none transition-colors resize-none placeholder:text-gray-700"
                  />
                </div>

                {status === 'error' && (
                  <p className="text-red-400 text-xs font-mono">&gt; ERROR: {error}</p>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full btn-filled rounded-sm tracking-widest text-xs py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? 'TRANSMITTING...' : 'SEND_PACKET'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
