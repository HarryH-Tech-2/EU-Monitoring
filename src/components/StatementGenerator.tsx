import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FileText, Copy, Loader2, Shield, Link2, Download, Coffee } from 'lucide-react'
import { generateStatement } from '../lib/generator'
import type { StatementOptions } from '../lib/generator'
import { encodeOptions, decodeOptions, cleanTopic, MAX_TOPIC_LENGTH, severityLabels, shareTextFor, statementTitle } from '../lib/share'
import { SITE_URL, DONATE_URL, DONATE_CTA } from '../lib/site'
import { track } from '../lib/track'
import { DEFAULT_OPTIONS } from '../lib/defaults'
import { renderStatementImage, downloadOrShareImage } from '../lib/statementImage'

const TOPICS = [
  'artificial intelligence',
  'fisheries management',
  'migration policy',
  'cheese labeling standards',
  'banana trade regulations',
  'cybersecurity protocols',
  'inflation monitoring',
  'carbon emissions tracking',
  'transport infrastructure',
  'cross-border administrative alignment',
  'USB-C charging ports',
  'bottle caps that stay attached',
  'cookie consent banners',
  'roaming charges',
  'the price of olive oil',
  'daylight saving time',
  'Greenland',
  'tariffs',
  'social media algorithms',
  'cryptocurrency',
  'the housing market',
  'energy prices',
  'the Eurovision Song Contest',
  'avocado supply chains',
]

const CUSTOM = '__custom__'


function optionsFromUrl(): StatementOptions | null {
  if (typeof window === 'undefined') return null
  const m = window.location.pathname.match(/^\/s\/([A-Za-z0-9_-]+)\/?$/)
  return m ? decodeOptions(m[1]) : null
}

export default function StatementGenerator() {
  const [fromUrl] = useState(optionsFromUrl)
  const [options, setOptions] = useState<StatementOptions>(fromUrl ?? DEFAULT_OPTIONS)
  const [customMode, setCustomMode] = useState(() => !!fromUrl && !TOPICS.includes(fromUrl.topic))
  // Pre-generate a statement so the page (and crawlers) always see an example.
  const [statement, setStatement] = useState(() => generateStatement(fromUrl ?? DEFAULT_OPTIONS))
  const [generatedFor, setGeneratedFor] = useState<StatementOptions>(fromUrl ?? DEFAULT_OPTIONS)
  const [hasGenerated, setHasGenerated] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [copied, setCopied] = useState<'' | 'text' | 'link'>('')

  const shareUrl = `${SITE_URL}/s/${encodeOptions(generatedFor)}`

  useEffect(() => {
    if (fromUrl) {
      document.getElementById('generator')?.scrollIntoView({ block: 'start' })
      track('shared_statement_opened', { topic: fromUrl.topic })
    }
  }, [fromUrl])

  const handleGenerate = async () => {
    const topic = cleanTopic(options.topic)
    if (!topic) return
    const final = { ...options, topic }
    setIsGenerating(true)
    await new Promise((resolve) => setTimeout(resolve, 900))
    setStatement(generateStatement(final))
    setGeneratedFor(final)
    setHasGenerated(true)
    setIsGenerating(false)
    window.history.replaceState(null, '', `/s/${encodeOptions(final)}`)
    track('statement_generated', { topic, severity: final.severity, custom: customMode })
  }

  const flashCopied = (kind: 'text' | 'link') => {
    setCopied(kind)
    setTimeout(() => setCopied(''), 2000)
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(`${statement}\n\n${shareUrl}`)
    flashCopied('text')
    track('statement_shared', { method: 'copy_text' })
  }

  const handleCopyLink = async () => {
    await navigator.clipboard.writeText(shareUrl)
    flashCopied('link')
    track('statement_shared', { method: 'copy_link' })
  }

  const text = shareTextFor(generatedFor)
  const xUrl = `https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${encodeURIComponent(shareUrl)}`
  const bskyUrl = `https://bsky.app/intent/compose?text=${encodeURIComponent(`${text} ${shareUrl}`)}`

  const handleImage = async () => {
    const blob = await renderStatementImage({
      heading: statementTitle(generatedFor).replace('Official EU-style statement', 'Statement'),
      subheading: 'For immediate release. For indefinite monitoring.',
      body: statement,
      reference: `REF: MON/${new Date().getFullYear()}/${encodeOptions(generatedFor).slice(0, 6).toUpperCase()}`,
      stamp: severityLabels[generatedFor.severity - 1],
    })
    if (blob) {
      await downloadOrShareImage(blob, 'eu-monitoring-statement.png', `${text} ${shareUrl}`)
      track('statement_shared', { method: 'image' })
    }
  }

  const shareBtn =
    'bg-ops-dark border border-ops-border text-gray-300 px-3 py-2 rounded font-mono text-xs hover:border-ops-green hover:text-ops-green transition-colors flex items-center gap-2'

  return (
    <section id="generator" className="ops-panel">
      <div className="flex items-center space-x-3 mb-6">
        <FileText className="text-ops-green" size={28} />
        <div>
          <h2 className="text-2xl font-mono font-bold text-ops-green">EU STATEMENT GENERATOR</h2>
          <p className="text-gray-400 text-sm">
            Generate an official-sounding EU-style statement of concern about anything
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Controls */}
        <div className="space-y-6">
          <div>
            <label htmlFor="topic-select" className="block text-sm font-mono text-gray-400 mb-2">
              SITUATION TOPIC
            </label>
            <select
              id="topic-select"
              value={customMode ? CUSTOM : options.topic}
              onChange={(e) => {
                if (e.target.value === CUSTOM) {
                  setCustomMode(true)
                  setOptions({ ...options, topic: '' })
                } else {
                  setCustomMode(false)
                  setOptions({ ...options, topic: e.target.value })
                }
              }}
              className="w-full bg-ops-dark border border-ops-border rounded px-4 py-2 text-gray-100 font-mono text-sm focus:outline-none focus:border-ops-green transition-colors"
            >
              {TOPICS.map((topic) => (
                <option key={topic} value={topic}>
                  {topic.toUpperCase()}
                </option>
              ))}
              <option value={CUSTOM}>✎ CUSTOM SITUATION…</option>
            </select>
            {customMode && (
              <input
                type="text"
                autoFocus
                maxLength={MAX_TOPIC_LENGTH}
                value={options.topic}
                onChange={(e) => setOptions({ ...options, topic: e.target.value })}
                onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                placeholder="e.g. my landlord, the office printer, Mondays"
                className="mt-2 w-full bg-ops-dark border border-ops-green rounded px-4 py-2 text-gray-100 font-mono text-sm focus:outline-none"
                aria-label="Custom situation topic"
              />
            )}
          </div>

          <div>
            <label htmlFor="severity" className="block text-sm font-mono text-gray-400 mb-2">
              CONCERN SEVERITY: {options.severity} ({severityLabels[options.severity - 1]})
            </label>
            <input
              id="severity"
              type="range"
              min="1"
              max="5"
              value={options.severity}
              onChange={(e) => setOptions({ ...options, severity: parseInt(e.target.value) })}
              className="w-full accent-ops-green"
            />
            <div className="flex justify-between text-xs text-gray-500 font-mono mt-1">
              <span>MILD</span>
              <span>MODERATE</span>
              <span>GRAVE</span>
            </div>
          </div>

          <div className="space-y-3">
            {(
              [
                ['includeStakeholder', 'Include stakeholder consultation paragraph'],
                ['includeTimeline', 'Include implementation timeline paragraph'],
                ['includeJointStatement', 'Include joint statement with relevant partners'],
              ] as const
            ).map(([key, label]) => (
              <label key={key} className="flex items-center space-x-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={options[key]}
                  onChange={(e) => setOptions({ ...options, [key]: e.target.checked })}
                  className="w-4 h-4 accent-ops-green"
                />
                <span className="text-sm font-mono text-gray-300 group-hover:text-ops-green transition-colors">
                  {label}
                </span>
              </label>
            ))}
          </div>

          <div className="flex space-x-3">
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !cleanTopic(options.topic)}
              className="flex-1 bg-ops-green text-ops-dark px-6 py-3 rounded font-mono font-bold hover:bg-opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="animate-spin" size={18} />
                  <span>GENERATING...</span>
                </>
              ) : (
                <span>GENERATE STATEMENT</span>
              )}
            </button>
            <button
              onClick={handleCopy}
              className="bg-ops-dark border border-ops-green text-ops-green px-4 py-3 rounded font-mono hover:bg-ops-green hover:text-ops-dark transition-all flex items-center space-x-2"
              aria-label="Copy statement to clipboard"
            >
              <Copy size={18} />
              <span className="hidden sm:inline">{copied === 'text' ? 'COPIED' : 'COPY'}</span>
            </button>
          </div>
        </div>

        {/* Output */}
        <div className="space-y-3">
          <div className="bg-ops-dark border border-ops-border rounded-lg p-6 min-h-[400px] relative">
            <motion.div key={statement} initial={{ opacity: 0.4 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
              <div className="absolute top-4 right-4 flex items-center space-x-2 bg-ops-green bg-opacity-10 border border-ops-green px-3 py-1 rounded">
                <Shield size={14} className="text-ops-green" />
                <span className="text-xs font-mono text-ops-green font-bold">
                  {hasGenerated || fromUrl ? 'CLASSIFIED: PUBLIC RELEASE' : 'SAMPLE STATEMENT'}
                </span>
              </div>
              <div className="text-sm text-gray-300 leading-relaxed space-y-4 mt-8">
                {statement.split('\n\n').map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Share bar */}
          <div className="flex flex-wrap gap-2" aria-label="Share this statement">
            <a href={xUrl} target="_blank" rel="noopener noreferrer" className={shareBtn} onClick={() => track('statement_shared', { method: 'x' })}>
              <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2H21.5l-7.5 8.574L22.5 22h-6.78l-5.31-6.95L4.32 22H1.06l8.03-9.18L1.5 2h6.94l4.8 6.34L18.244 2Zm-1.19 18h1.87L7.04 4H5.05l12.004 16Z" />
              </svg>
              POST ON X
            </a>
            <a href={bskyUrl} target="_blank" rel="noopener noreferrer" className={shareBtn} onClick={() => track('statement_shared', { method: 'bluesky' })}>
              <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
                <path d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.378 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.039.415-.056-.138.022-.276.04-.415.056-3.912.58-7.387 2.005-2.83 7.078 5.013 5.19 6.87-1.113 7.823-4.308.953 3.195 2.05 9.271 7.733 4.308 4.267-4.308 1.172-6.498-2.74-7.078a8.741 8.741 0 0 1-.415-.056c.14.017.279.036.415.056 2.67.297 5.568-.628 6.383-3.364.246-.828.624-5.79.624-6.478 0-.69-.139-1.861-.902-2.206-.659-.298-1.664-.62-4.3 1.24C16.046 4.748 13.087 8.687 12 10.8Z" />
              </svg>
              BLUESKY
            </a>
            <button onClick={handleCopyLink} className={shareBtn}>
              <Link2 size={14} />
              {copied === 'link' ? 'LINK COPIED' : 'COPY LINK'}
            </button>
            <button onClick={handleImage} className={shareBtn}>
              <Download size={14} />
              SAVE AS IMAGE
            </button>
          </div>

          {/* Ask at the moment of delight */}
          {hasGenerated && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs font-mono text-gray-400 flex items-center gap-2 flex-wrap"
            >
              <Coffee size={14} className="text-ops-yellow" />
              This statement was funded by readers like you.
              <a
                href={DONATE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ops-yellow hover:underline"
                onClick={() => track('donate_click', { location: 'generator_nudge' })}
              >
                {DONATE_CTA} →
              </a>
            </motion.p>
          )}
        </div>
      </div>
    </section>
  )
}
