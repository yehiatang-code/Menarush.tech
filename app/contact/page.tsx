"use client";

import { useState } from "react";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!data.success) {
        throw new Error(data.error || "Submission failed");
      }

      setSuccess(true);
      form.reset();
    } catch (err: any) {
      setError("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      {/* Header */}
      <section className="px-6 py-24 md:py-32 lg:py-40 bg-[var(--bg-primary)]">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)] mb-8 md:mb-10">
            Contact Us
          </h1>
          <p className="text-base md:text-lg lg:text-xl text-[var(--text-secondary)] max-w-3xl leading-relaxed">
            Ready to build reliable digital infrastructure for your global platform? Let's discuss how we can help you design, build, and operate scalable digital systems with compliant local execution.
          </p>
        </div>
      </section>

      {/* Contact Form */}
      <section className="px-6 py-24 bg-[var(--bg-secondary)]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <h2 className="text-3xl md:text-4xl font-medium mb-8 text-[var(--text-primary)] tracking-tight">Contact us via this form :</h2>

              {success && (
                <div className="mb-6 p-6 bg-green-500/10 border border-green-500/30 rounded-xl">
                  <p className="text-base text-green-400 text-center leading-relaxed">
                    Thank you for your message. We'll get back to you shortly.
                  </p>
                </div>
              )}

              {error && (
                <div className="mb-6 p-6 bg-red-500/10 border border-red-500/30 rounded-xl">
                  <p className="text-base text-red-400 leading-relaxed">{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Honeypot field */}
                <input type="text" name="website" className="hidden" aria-hidden="true" tabIndex={-1} autoComplete="off" />

                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                    Full Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your full name"
                    className="w-full px-4 py-3 bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors rounded-lg"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="your.email@example.com"
                    className="w-full px-4 py-3 bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors rounded-lg"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                    Company (optional)
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    placeholder="Your company name"
                    className="w-full px-4 py-3 bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors rounded-lg"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    className="w-full px-4 py-3 bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] transition-colors rounded-lg"
                    defaultValue=""
                  >
                    <option value="" disabled className="bg-[var(--bg-surface)] text-[var(--text-muted)]">
                      Select a subject
                    </option>
                    <option value="Software & SaaS Development" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">
                      Software & SaaS Development
                    </option>
                    <option value="Digital Platform Engineering" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">
                      Digital Platform Engineering
                    </option>
                    <option value="Data & Intelligence Solutions" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">
                      Data & Intelligence Solutions
                    </option>
                    <option value="Local Operations & BPO" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">
                      Local Operations & BPO
                    </option>
                    <option value="Technology Consulting" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">
                      Technology Consulting
                    </option>
                    <option value="Compliance & Trust" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">
                      Compliance & Trust
                    </option>
                    <option value="General Inquiry" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">
                      General Inquiry
                    </option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    placeholder="Your message"
                    className="w-full px-4 py-3 bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors resize-none rounded-lg"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full px-8 py-3.5 rounded-full bg-[var(--accent)] text-white font-medium hover:bg-[var(--accent-hover)] transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-3xl md:text-4xl font-medium mb-8 text-[var(--text-primary)] tracking-tight">Get in Touch</h2>
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-medium mb-3 text-[var(--text-primary)]">Location</h3>
                  <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                    MENARUSH TECHNOLOGY is an Egypt-registered technology company based in Cairo, Egypt. We provide technology services and local operational support to both local and international businesses.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-medium mb-3 text-[var(--text-primary)]">Our Services</h3>
                  <p className="text-base text-[var(--text-secondary)] mb-3 leading-relaxed">
                    We help global companies design, build, and operate scalable digital systems. Our services include:
                  </p>
                  <ul className="space-y-2 text-base text-[var(--text-secondary)] leading-relaxed">
                    <li className="flex items-start">
                      <span className="text-[var(--accent)] mr-2">•</span>
                      <span>Software & SaaS development for scalable systems</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[var(--accent)] mr-2">•</span>
                      <span>Digital platform engineering and operations</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[var(--accent)] mr-2">•</span>
                      <span>Data, analytics, and intelligence solutions</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[var(--accent)] mr-2">•</span>
                      <span>Local operations & BPO for global platforms</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[var(--accent)] mr-2">•</span>
                      <span>Technology consulting and implementation</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-medium mb-3 text-[var(--text-primary)]">Response Time</h3>
                  <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                    We aim to respond to all inquiries within 2-3 business days. For urgent matters, please indicate this in your message.
                  </p>
                </div>

                <div className="p-6 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:bg-[var(--bg-surface)]/80 cursor-pointer">
                  <h3 className="text-xl font-medium mb-3 text-[var(--text-primary)]">Data Protection & Confidentiality</h3>
                  <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                    All information provided through this contact form will be used solely for the purpose of responding to your inquiry. We maintain strict data protection and confidentiality practices in accordance with our compliance-first framework.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
