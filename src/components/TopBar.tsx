import { useState, useEffect } from 'react'
import { Activity, Coffee } from 'lucide-react'
import { DONATE_URL, DONATE_CTA, X_URL } from '../lib/site'
import { track } from '../lib/track'

// Isolated so the per-second tick only re-renders the clock, not the whole bar.
function UtcClock() {
  const [time, setTime] = useState<Date | null>(null)

  useEffect(() => {
    setTime(new Date())
    const interval = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="hidden md:block text-xs sm:text-sm font-mono text-gray-400 bg-ops-dark px-3 py-1 rounded border border-ops-border whitespace-nowrap min-w-[13.5rem] text-center">
      {time ? time.toISOString().replace('T', ' ').slice(0, 19) + ' UTC' : '---- -- -- --:--:-- UTC'}
    </div>
  )
}

export default function TopBar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-ops-panel border-b border-ops-border h-16">
      <div className="h-full px-4 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Site name (the page's single h1 lives in the Overview hero) */}
        <a href="/" className="flex items-center space-x-3 flex-shrink-0" aria-label="Home">
          <Activity className="text-ops-green animate-pulse-slow" size={24} />
          <span className="font-mono font-bold text-ops-green tracking-tight text-sm sm:text-lg xl:text-xl">
            <span className="hidden sm:inline">IS THE EU MONITORING THE SITUATION?</span>
            <span className="sm:hidden">EU MONITORING?</span>
          </span>
        </a>

        {/* Center: Operational status */}
        <div className="hidden xl:flex items-center space-x-2 bg-ops-dark px-4 py-2 rounded border border-ops-green">
          <span className="status-led bg-ops-green animate-pulse"></span>
          <span className="text-sm font-mono text-ops-green">OPERATIONAL STATUS: ACTIVE</span>
        </div>

        {/* Right: X + donate + UTC time */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={X_URL}
            target="_blank"
            rel="noopener noreferrer me"
            className="text-gray-300 hover:text-white transition-colors p-2 rounded border border-ops-border bg-ops-dark flex items-center"
            aria-label="Follow on X"
            onClick={() => track('social_click', { network: 'x', location: 'topbar' })}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
              <path d="M18.244 2H21.5l-7.5 8.574L22.5 22h-6.78l-5.31-6.95L4.32 22H1.06l8.03-9.18L1.5 2h6.94l4.8 6.34L18.244 2Zm-1.19 18h1.87L7.04 4H5.05l12.004 16Z" />
            </svg>
          </a>

          <a
            href={DONATE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-ops-yellow text-ops-dark px-3 sm:px-4 py-2 rounded font-mono font-bold text-xs sm:text-sm hover:bg-opacity-90 transition-all flex items-center gap-2 whitespace-nowrap"
            aria-label={DONATE_CTA.toLowerCase()}
            onClick={() => track('donate_click', { location: 'topbar' })}
          >
            <Coffee size={16} />
            <span className="hidden sm:inline">{DONATE_CTA}</span>
          </a>

          <UtcClock />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ops-green to-transparent opacity-30 animate-pulse"></div>
    </header>
  )
}
