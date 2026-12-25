'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { dict, isLang, Lang } from '@/lib/i18n'

export default function ContactPage({ params }: { params: { lang: string } }) {
  const lang = (isLang(params.lang) ? params.lang : 'en') as Lang
  const t = dict[lang].contact
  const f = t.form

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
      setError(f.error)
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
        <div className="absolute inset-y-0 end-0 w-full opacity-60 md:w-3/5">
          <Image src="/images/ai.webp" alt="" fill priority sizes="60vw" className="object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#04060c] via-[#04060c]/80 to-transparent rtl:bg-gradient-to-l" />
        </div>
        <div className="bg-grid absolute inset-0 opacity-30" />
        <div className="glow-orb -top-40 end-[-10%] h-[420px] w-[420px] bg-[#5B8CFF]/20" />
        <div className="container-x relative py-20 md:py-24">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1 className="h1 mt-4 max-w-3xl">{t.title}</h1>
          <p className="lead mt-6 max-w-2xl">{t.lead}</p>
        </div>
      </section>

      <section className="container-x section-y">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Form */}
          <div className="lg:col-span-7">
            <div className="glass rounded-3xl p-7 md:p-10">
              {success && (
                <div className="mb-6 rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-sm text-emerald-300">
                  {f.success}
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
                      {f.name}
                    </label>
                    <input id="name" name="name" type="text" required placeholder={f.namePh} className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="email" className={labelCls}>
                      {f.email}
                    </label>
                    <input id="email" name="email" type="email" required placeholder={f.emailPh} className={inputCls} />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="company" className={labelCls}>
                      {f.company}
                    </label>
                    <input id="company" name="company" type="text" placeholder={f.companyPh} className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="subject" className={labelCls}>
                      {f.subject}
                    </label>
                    <select id="subject" name="subject" required defaultValue="" className={inputCls}>
                      <option value="" disabled>
                        {f.subjectPh}
                      </option>
                      {t.subjects.map((s) => (
                        <option key={s.value} value={s.value} className="bg-[#0B1120]">
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className={labelCls}>
                    {f.message}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    placeholder={f.messagePh}
                    className={`${inputCls} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? f.sending : f.send}
                </button>

                <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                  {f.privacyPre}{' '}
                  <Link href={`/${lang}/privacy`} className="text-[#9DB8FF] hover:text-white">
                    {f.privacyLink}
                  </Link>
                  {f.privacyPost}
                </p>
              </form>
            </div>
          </div>

          {/* Info */}
          <aside className="lg:col-span-5">
            <div className="space-y-5">
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                  {t.info.direct}
                </p>
                <ul className="mt-5 space-y-4 text-sm">
                  <li>
                    <span className="block text-xs text-[var(--text-muted)]">{t.info.email}</span>
                    <a href="mailto:support@menarushtechnology.com" className="mt-1 block text-[#9DB8FF] hover:text-white">
                      support@menarushtechnology.com
                    </a>
                  </li>
                  <li>
                    <span className="block text-xs text-[var(--text-muted)]">{t.info.whatsapp}</span>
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
                    <span className="block text-xs text-[var(--text-muted)]">{t.info.address}</span>
                    <span className="mt-1 block leading-relaxed text-[var(--text-secondary)]">
                      {t.info.addressText}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                  {t.info.responseTime}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {t.info.responseText}
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                  {t.info.company}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {t.info.companyText}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}
