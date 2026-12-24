import PageHero from '@/components/PageHero'

export const metadata = {
  title: 'Terms of Service',
  description: 'Terms governing the use of the MENARUSH TECHNOLOGY website.',
}

export default function TermsPage() {
  return (
    <div>
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        lead="Terms governing the use of the MENARUSH TECHNOLOGY website."
      />

      <section className="container-x section-y">
        <div className="max-w-3xl space-y-10 text-sm leading-relaxed text-[var(--text-secondary)]">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
            Last updated: December 2026
          </p>

          <div>
            <h2 className="h3 text-xl">1. Company</h2>
            <p className="mt-3">
              This website is operated by MENARUSH TECHNOLOGY, an Egyptian limited liability
              company (LLC) registered with ITIDA, located at Unit 614, 6th Floor, 16B Wali Al Ahd
              Street, Hadayek El Qobba, Cairo, Egypt.
            </p>
          </div>

          <div>
            <h2 className="h3 text-xl">2. Website content</h2>
            <p className="mt-3">
              The content on this website describes our services for general information. It is
              not a binding offer. The scope, price, timeline and terms of any engagement are set
              out in a separate written agreement signed by both parties.
            </p>
          </div>

          <div>
            <h2 className="h3 text-xl">3. Intellectual property</h2>
            <p className="mt-3">
              Unless otherwise stated, the content, design and marks on this website belong to
              MENARUSH TECHNOLOGY. You may not reproduce or use them without our prior written
              permission.
            </p>
          </div>

          <div>
            <h2 className="h3 text-xl">4. Third-party links</h2>
            <p className="mt-3">
              This website may link to third-party sites (for example, WhatsApp). We are not
              responsible for their content or privacy practices.
            </p>
          </div>

          <div>
            <h2 className="h3 text-xl">5. Limitation of liability</h2>
            <p className="mt-3">
              This website is provided “as is”. To the extent permitted by law, MENARUSH TECHNOLOGY
              is not liable for any loss arising from reliance on the information published here.
              Liability under a client engagement is governed by the applicable contract.
            </p>
          </div>

          <div>
            <h2 className="h3 text-xl">6. Governing law</h2>
            <p className="mt-3">
              These terms are governed by the laws of the Arab Republic of Egypt.
            </p>
          </div>

          <div>
            <h2 className="h3 text-xl">7. Contact</h2>
            <p className="mt-3">
              Questions about these terms:{' '}
              <a href="mailto:support@menarushtechnology.com" className="text-[#9DB8FF] hover:text-white">
                support@menarushtechnology.com
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
