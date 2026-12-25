'use client'

import { useState } from 'react'
import Icon from '@/components/Icon'

const subjects = [
  'AI Services',
  'Software & SaaS Development',
  'Digital Platform Engineering',
  'Data, Analytics & Intelligence',
  'Local Operations & BPO',
  'Technology Consulting',
  'Compliance & Trust',
  'General Inquiry',
]

export default function ContactPage() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const form = e.currentTarget
    const formData = new FormData(form)
    const payload = Object.fromEntries(formData.entries())

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await res.json()
      if (!data.success) throw new Error(data.error || 'Submission failed')
      setSuccess(true)
      form.reset()
    } catch (err) {
      setError('Something went wrong. Please try again, or email support@menarushtechnology.com.')
    } finally {
      setLoading(false)
    }
  }

  const inputCls =
    'w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none transition-colors focus:border-[#22D3EE]/60 focus:bg-white/[0.05]'
  const labelCls = 'mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]'

  return (
    <div>
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div className="bg-grid absolute inset-0 opacity-30" />
        <div className="glow-orb -top-40 right-[-10%] h-[420px] w-[420px] bg-[#5B8CFF]/20" />
        <div className="container-x relative py-20 md:py-24">
          <p className="eyebrow">Contact</p>
          <h1 className="h1 mt-4 max-w-3xl">Let&apos;s talk.</h1>
          <p className="lead mt-6 max-w-2xl">
            Building a platform, or want a workflow automated? Tell us what you need — we reply
            within 2–3 business days.
          </p>
        </div>
      </section>

      <section className="container-x section-y">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Form */}
          <div className="lg:col-span-7">
            <div className="glass rounded-3xl p-7 md:p-10">
              {success && (
                <div className="mb-6 rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-sm text-emerald-300">
                  Thank you for your message. We&apos;ll get back to you shortly.
                </div>
              )}
              {error && (
                <div className="mb-6 rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-sm text-red-300">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <input
                  type="text"
                  name="website"
                  className="hidden"
                  aria-hidden="true"
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={labelCls}>
                      Full name *
                    </label>
                    <input id="name" name="name" type="text" required placeholder="Your name" className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="email" className={labelCls}>
                      Email *
                    </label>
                    <input id="email" name="email" type="email" required placeholder="you@company.com" className={inputCls} />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="company" className={labelCls}>
                      Company
                    </label>
                    <input id="company" name="company" type="text" placeholder="Company name (optional)" className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="subject" className={labelCls}>
                      What is it about? *
                    </label>
                    <select id="subject" name="subject" required defaultValue="" className={inputCls}>
                      <option value="" disabled>
                        Select a subject
                      </option>
                      {subjects.map((s) => (
                        <option key={s} value={s} className="bg-[#0B1120]">
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className={labelCls}>
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    placeholder="Tell us what you need — a video, a chatbot, a platform, a workflow."
                    className={`${inputCls} resize-none`}
                  />
                </div>

                <button type="submit" disabled={loading} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60">
                  {loading ? 'Sending…' : 'Send message'}
                </button>

                <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                  By sending this message you agree to our{' '}
                  <a href="/privacy" className="text-[#9DB8FF] hover:text-white">
                    Privacy Policy
                  </a>
                  . We use your details only to respond to your inquiry.
                </p>
              </form>
            </div>
          </div>

          {/* Info */}
          <aside className="lg:col-span-5">
            <div className="space-y-5">
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                  Direct
                </p>
                <ul className="mt-5 space-y-4 text-sm">
                  <li>
                    <span className="block text-xs text-[var(--text-muted)]">Email</span>
                    <a href="mailto:support@menarushtechnology.com" className="mt-1 block text-[#9DB8FF] hover:text-white">
                      support@menarushtechnology.com
                    </a>
                  </li>
                  <li>
                    <span className="block text-xs text-[var(--text-muted)]">WhatsApp</span>
                    <a
                      href="https://wa.me/201018499764"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block text-[#9DB8FF] hover:text-white"
                    >
                      +20 101 849 9764
                    </a>
                  </li>
                  <li>
                    <span className="block text-xs text-[var(--text-muted)]">Address</span>
                    <span className="mt-1 block leading-relaxed text-[var(--text-secondary)]">
                      Unit 614, 6th Floor, 16B Wali Al Ahd Street, Hadayek El Qobba, Cairo, Egypt
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                  Response time
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  We aim to respond to all inquiries within 2–3 business days. For urgent matters,
                  say so in your message — or message us on WhatsApp.
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                  Company
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  MENARUSH TECHNOLOGY — Egyptian LLC, ITIDA-registered. D-U-N-S 849222608.
                  Contract-based B2B delivery.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}
