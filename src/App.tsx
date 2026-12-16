import { useState, useEffect } from 'react'
import { Analytics } from '@vercel/analytics/react'
import TopBar from './components/TopBar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import Overview from './components/Overview'
import StatementGenerator from './components/StatementGenerator'
import ConcernDashboard from './components/ConcernDashboard'
import Committees from './components/Committees'
import About from './components/About'
import Faq from './components/Faq'
import Support from './components/Support'
import FundedCertificate from './components/FundedCertificate'

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    // Smooth scroll for in-page anchor links (delegated, so it covers late-rendered links too)
    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest('a[href^="#"]')
      if (!anchor) return
      const href = anchor.getAttribute('href')
      const target = href && href.length > 1 ? document.querySelector(href) : null
      if (target) {
        e.preventDefault()
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        history.replaceState(null, '', href)
        setMobileMenuOpen(false)
      }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return (
    <div className="min-h-screen bg-ops-dark text-gray-100">
      <TopBar />

      <div className="flex pt-16">
        <Sidebar isOpen={mobileMenuOpen} onToggle={() => setMobileMenuOpen(!mobileMenuOpen)} />

        <main className="flex-1 ml-0 lg:ml-64 min-w-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 [&>section]:scroll-mt-20">
            <Overview />
            <StatementGenerator />
            <ConcernDashboard />
            <Committees />
            <Faq />
            <About />
            <Support />
          </div>

          <Footer />
        </main>
      </div>

      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden" onClick={() => setMobileMenuOpen(false)} />
      )}

      <FundedCertificate />
      <Analytics />
    </div>
  )
}

export default App
