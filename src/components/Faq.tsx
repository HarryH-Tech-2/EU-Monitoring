import { HelpCircle } from 'lucide-react'
import { faqs } from '../lib/site'

export default function Faq() {
  return (
    <section id="faq" className="ops-panel" aria-labelledby="faq-heading">
      <div className="flex items-center space-x-3 mb-6">
        <HelpCircle className="text-ops-green" size={28} />
        <div>
          <h2 id="faq-heading" className="text-2xl font-mono font-bold text-ops-green">
            FREQUENTLY ASKED QUESTIONS
          </h2>
          <p className="text-gray-400 text-sm">Answers have been approved by the relevant committee</p>
        </div>
      </div>

      <div className="space-y-3">
        {faqs.map((f, i) => (
          <details
            key={f.q}
            open={i < 2}
            className="group bg-ops-dark border border-ops-border rounded-lg p-4 open:border-ops-green transition-colors"
          >
            <summary className="cursor-pointer list-none flex items-start justify-between gap-4">
              <h3 className="text-sm sm:text-base font-mono font-bold text-gray-100">{f.q}</h3>
              <span className="text-ops-green font-mono group-open:rotate-45 transition-transform">+</span>
            </summary>
            <p className="mt-3 text-sm text-gray-300 leading-relaxed">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
