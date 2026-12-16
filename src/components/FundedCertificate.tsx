import { useEffect, useState } from 'react'
import { BadgeCheck, Download, X as Close } from 'lucide-react'
import { SITE_URL } from '../lib/site'
import { track } from '../lib/track'
import { renderStatementImage, downloadOrShareImage } from '../lib/statementImage'

// Shown when a supporter is redirected back with ?funded=1
// (set this as the "thank you" redirect URL in Buy Me a Coffee).
export default function FundedCertificate() {
  const [open, setOpen] = useState(false)
  const [ref] = useState(() => `GRANT/${new Date().getFullYear()}/${Math.floor(10000 + Math.random() * 89999)}`)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('funded') === '1') {
      setOpen(true)
      track('donation_returned')
      params.delete('funded')
      const qs = params.toString()
      window.history.replaceState(null, '', window.location.pathname + (qs ? `?${qs}` : '') + window.location.hash)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  if (!open) return null

  const body =
    'Following a comprehensive review of the application, the relevant committee is pleased to confirm that your contribution to continuous situation monitoring has been APPROVED.\n\nDisbursement of gratitude will occur within 7–10 business years. Your support has been entered into the record, translated into 24 languages and referred to a working group for further appreciation.\n\nMonitoring continues. Thanks to you, it continues slightly longer.'

  const shareText = 'I have officially funded the EU monitoring the situation. Funding approved; action not anticipated.'
  const xUrl = `https://x.com/intent/post?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(SITE_URL)}`

  const download = async () => {
    const blob = await renderStatementImage({
      heading: 'Certificate of Funding Approval',
      subheading: 'Issued to: A Contributing Partner of Monitoring Operations',
      body,
      reference: `REF: ${ref}`,
      stamp: 'APPROVED',
    })
    if (blob) await downloadOrShareImage(blob, 'monitoring-funding-certificate.png', `${shareText} ${SITE_URL}`)
    track('certificate_shared', { method: 'image' })
  }

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/70 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-title"
      onClick={() => setOpen(false)}
    >
      <div
        className="relative max-w-lg w-full bg-ops-panel border-2 border-ops-yellow rounded-lg p-6 sm:p-8 font-mono"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={() => setOpen(false)} className="absolute top-3 right-3 text-gray-400 hover:text-white" aria-label="Close">
          <Close size={20} />
        </button>
        <BadgeCheck className="text-ops-yellow mb-3" size={40} />
        <p className="text-xs text-gray-500">{ref}</p>
        <h2 id="cert-title" className="text-xl font-bold text-ops-yellow mt-1 mb-4">
          FUNDING APPROVED
        </h2>
        <div className="text-sm text-gray-300 space-y-3 leading-relaxed font-sans">
          {body.split('\n\n').map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <a
            href={xUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('certificate_shared', { method: 'x' })}
            className="bg-ops-yellow text-ops-dark px-4 py-2 rounded font-bold text-xs"
          >
            ANNOUNCE ON X
          </a>
          <button onClick={download} className="border border-ops-yellow text-ops-yellow px-4 py-2 rounded text-xs flex items-center gap-2">
            <Download size={14} /> SAVE CERTIFICATE
          </button>
        </div>
      </div>
    </div>
  )
}
