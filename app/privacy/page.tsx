import PageHero from '@/components/PageHero'

export const metadata = {
  title: 'Privacy Policy',
  description: 'How MENARUSH TECHNOLOGY handles the information you share through this website.',
}

export default function PrivacyPage() {
  return (
    <div>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        lead="How MENARUSH TECHNOLOGY handles the information you share through this website."
      />

      <section className="container-x section-y">
        <div className="max-w-3xl space-y-10 text-sm leading-relaxed text-[var(--text-secondary)]">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
            Last updated: December 2026
          </p>

          <div>
            <h2 className="h3 text-xl">1. Who we are</h2>
            <p className="mt-3">
              MENARUSH TECHNOLOGY is an Egyptian limited liability company (LLC), registered with
              ITIDA, located at Unit 614, 6th Floor, 16B Wali Al Ahd Street, Hadayek El Qobba,
              Cairo, Egypt. For any privacy question, contact{' '}
              <a href="mailto:support@menarushtechnology.com" className="text-[#9DB8FF] hover:text-white">
                support@menarushtechnology.com
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="h3 text-xl">2. Information we collect</h2>
            <p className="mt-3">
              When you use the contact form, we collect the details you choose to submit: name,
              email address, company name (optional), subject and your message.
            </p>
          </div>

          <div>
            <h2 className="h3 text-xl">3. How we use it</h2>
            <p className="mt-3">
              We use your information solely to respond to your inquiry, to prepare a proposal if
              you request one, and to keep the related business correspondence. We do not sell or
              rent your information.
            </p>
          </div>

          <div>
            <h2 className="h3 text-xl">4. Sharing</h2>
            <p className="mt-3">
              We do not share your information with third parties except: (a) where necessary to
              operate this website and our email (for example, hosting and email service
              providers), and (b) where required by applicable law.
            </p>
          </div>

          <div>
            <h2 className="h3 text-xl">5. Retention</h2>
            <p className="mt-3">
              We keep contact messages and related correspondence for as long as needed to handle
              your inquiry and to meet legal or record-keeping requirements.
            </p>
          </div>

          <div>
            <h2 className="h3 text-xl">6. Cookies</h2>
            <p className="mt-3">
              This website does not use advertising or third-party tracking cookies.
            </p>
          </div>

          <div>
            <h2 className="h3 text-xl">7. Your rights</h2>
            <p className="mt-3">
              You may request access to, correction of, or deletion of the information you sent us
              by writing to{' '}
              <a href="mailto:support@menarushtechnology.com" className="text-[#9DB8FF] hover:text-white">
                support@menarushtechnology.com
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="h3 text-xl">8. Changes</h2>
            <p className="mt-3">
              We may update this policy from time to time. The latest version is always published
              on this page.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
