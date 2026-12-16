import { DONATE_URL, DONATE_CTA, X_URL, X_HANDLE } from '../lib/site'
import { track } from '../lib/track'

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-ops-border bg-ops-panel py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4">
          <p className="text-sm text-gray-400 font-mono">
            Co-funded by monitoring. Implemented by monitoring. Audited by monitoring.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-2 text-xs text-gray-500">
            <span>OPERATIONAL SINCE 2024</span>
            <span>•</span>
            <span>PARODY. NOT AFFILIATED WITH THE EU</span>
            <span>•</span>
            <a href={X_URL} target="_blank" rel="noopener noreferrer me" className="hover:text-gray-300">
              @{X_HANDLE}
            </a>
            <span>•</span>
            <a
              href={DONATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ops-yellow hover:underline"
              onClick={() => track('donate_click', { location: 'footer' })}
            >
              {DONATE_CTA}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
