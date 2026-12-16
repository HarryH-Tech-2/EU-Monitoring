import { Coffee, DollarSign, TrendingUp, Award, ShoppingBag, Repeat } from 'lucide-react'
import { getStableValue } from '../lib/random'
import { DONATE_URL, DONATE_CTA, funding, contributors } from '../lib/site'
import { track } from '../lib/track'

export default function Support() {
  const budgetAllocated = getStableValue('budget-allocated', 500, 2000)
  const budgetSpent = getStableValue('budget-spent', 450, 1950)
  const budgetRemaining = Math.max(0, budgetAllocated - budgetSpent)

  const goalPct =
    funding.raised !== null ? Math.min(100, Math.round((funding.raised / funding.goal) * 100)) : 0

  return (
    <section id="support" className="ops-panel">
      <div className="flex items-center space-x-3 mb-6">
        <Coffee className="text-ops-yellow" size={28} />
        <div>
          <h2 className="text-2xl font-mono font-bold text-ops-green">OPERATIONAL FUNDING</h2>
          <p className="text-gray-400 text-sm">
            This site is reader-funded. Monitoring is free. Monitoring infrastructure is not.
          </p>
        </div>
      </div>

      {/* Real goal (only shown when configured) */}
      {funding.raised !== null && (
        <div className="bg-ops-dark border border-ops-yellow rounded-lg p-5 mb-6">
          <div className="flex justify-between items-baseline mb-2 font-mono">
            <span className="text-xs text-ops-yellow font-bold">
              {funding.goalLabel.toUpperCase()} (ACTUAL FIGURES, UNLIKE EVERYTHING ELSE HERE)
            </span>
            <span className="text-sm text-gray-200">
              €{funding.raised} / €{funding.goal}
            </span>
          </div>
          <div className="w-full bg-ops-panel rounded-full h-3 overflow-hidden" role="progressbar" aria-valuenow={goalPct} aria-valuemin={0} aria-valuemax={100}>
            <div className="h-full bg-ops-yellow" style={{ width: `${goalPct}%` }} />
          </div>
          <p className="text-xs font-mono text-gray-500 mt-2">{goalPct}% funded this month</p>
        </div>
      )}

      {/* Tiers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {funding.tiers.map((tier) => (
          <a
            key={tier.id}
            href={DONATE_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('donate_click', { location: 'tier', tier: tier.id })}
            className="group bg-ops-dark border border-ops-border rounded-lg p-5 hover:border-ops-yellow transition-colors flex flex-col"
          >
            <span className="text-3xl font-mono font-bold text-ops-yellow">{tier.price}</span>
            <span className="mt-2 text-sm font-mono font-bold text-gray-100">{tier.title}</span>
            <span className="mt-2 text-xs text-gray-400 leading-relaxed flex-1">{tier.description}</span>
            <span className="mt-4 text-xs font-mono text-ops-yellow group-hover:underline">AUTHORISE DISBURSEMENT →</span>
          </a>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          {/* Main CTA */}
          <div className="bg-ops-dark border border-ops-yellow rounded-lg p-6 text-center">
            <Coffee className="mx-auto mb-4 text-ops-yellow" size={44} />
            <h3 className="text-lg font-mono font-bold text-ops-yellow mb-2">{DONATE_CTA}</h3>
            <p className="text-sm text-gray-300 mb-6">
              Every contribution pays for hosting, domain renewal and the coffee consumed by monitoring
              personnel during extended observation periods.
            </p>
            <a
              href={DONATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('donate_click', { location: 'support_main' })}
              className="inline-flex items-center gap-2 bg-ops-yellow text-ops-dark px-8 py-3 rounded-lg font-mono font-bold hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              <Coffee size={18} /> {DONATE_CTA}
            </a>
            <p className="text-xs text-gray-500 font-mono mt-4">Processed securely via Buy Me a Coffee</p>

            {(funding.membershipUrl || funding.merchUrl) && (
              <div className="mt-6 pt-6 border-t border-ops-border flex flex-col sm:flex-row gap-3 justify-center">
                {funding.membershipUrl && (
                  <a
                    href={funding.membershipUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track('donate_click', { location: 'membership' })}
                    className="inline-flex items-center justify-center gap-2 border border-ops-yellow text-ops-yellow px-4 py-2 rounded font-mono text-xs hover:bg-ops-yellow hover:text-ops-dark transition-colors"
                  >
                    <Repeat size={14} /> MONITORING SUBSCRIPTION (MONTHLY)
                  </a>
                )}
                {funding.merchUrl && (
                  <a
                    href={funding.merchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track('merch_click')}
                    className="inline-flex items-center justify-center gap-2 border border-ops-green text-ops-green px-4 py-2 rounded font-mono text-xs hover:bg-ops-green hover:text-ops-dark transition-colors"
                  >
                    <ShoppingBag size={14} /> OFFICIAL* MERCHANDISE
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Contributing partners */}
          <div className="bg-ops-dark border border-ops-border rounded-lg p-6">
            <h3 className="text-sm font-mono font-bold text-ops-green mb-4 flex items-center gap-2">
              <Award size={16} /> CONTRIBUTING PARTNERS & MEMBER STATES
            </h3>
            <ul className="flex flex-wrap gap-2">
              {contributors.map((name) => (
                <li key={name} className="text-xs font-mono border border-ops-yellow text-ops-yellow rounded px-2 py-1">
                  {name}
                </li>
              ))}
              <li>
                <a
                  href={DONATE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track('donate_click', { location: 'partners_slot' })}
                  className="text-xs font-mono border border-dashed border-gray-600 text-gray-500 rounded px-2 py-1 hover:border-ops-yellow hover:text-ops-yellow transition-colors inline-block"
                >
                  + YOUR NAME HERE (seat vacant, awaiting accession)
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Fake budget dashboard */}
        <div className="space-y-6">
          <div className="bg-ops-dark border border-ops-border rounded-lg p-6">
            <h3 className="text-sm font-mono font-bold text-ops-green mb-4">CURRENT FISCAL PERIOD</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <DollarSign size={16} className="text-gray-500" />
                  <span className="text-xs font-mono text-gray-400">Budget Allocated</span>
                </div>
                <span className="text-sm font-mono text-ops-green">€{budgetAllocated}K</span>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center space-x-2">
                    <TrendingUp size={16} className="text-gray-500" />
                    <span className="text-xs font-mono text-gray-400">Budget Spent</span>
                  </div>
                  <span className="text-sm font-mono text-ops-amber">€{budgetSpent}K</span>
                </div>
                <div className="w-full bg-ops-panel rounded-full h-2 overflow-hidden">
                  <div className="h-full bg-ops-amber" style={{ width: `${(budgetSpent / budgetAllocated) * 100}%` }} />
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-gray-400">Remaining</span>
                <span className="text-sm font-mono text-gray-300">€{budgetRemaining}K</span>
              </div>
            </div>
          </div>

          <div className="bg-ops-dark border border-ops-border rounded-lg p-6">
            <h3 className="text-sm font-mono font-bold text-ops-green mb-4">EXPENDITURE BREAKDOWN</h3>
            <div className="space-y-3 text-xs font-mono">
              {[
                ['Monitoring Operations', '42%'],
                ['Committee Coordination', '28%'],
                ['Documentation Services', '18%'],
                ['Stakeholder Consultations', '9%'],
                ['Coffee for Monitoring Personnel', '3%'],
              ].map(([label, pct]) => (
                <div key={label} className="flex justify-between">
                  <span className="text-gray-400">{label}</span>
                  <span className="text-gray-300">{pct}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
