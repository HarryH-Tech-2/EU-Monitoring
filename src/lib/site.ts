// Single source of truth for site-wide content and configuration.
// Edit this file to update the current situation, funding goal, contributors, etc.

export const SITE_URL = 'https://www.istheeumonitoringthesituation.com'
export const SITE_NAME = 'Is the EU Monitoring The Situation?'
export const X_HANDLE = 'HarryHH1993'
export const X_URL = `https://x.com/${X_HANDLE}`
export const DONATE_URL = 'https://buymeacoffee.com/harryhh'

// One consistent, in-world name for the donation call to action.
export const DONATE_CTA = 'KEEP THE MONITORS ONLINE'

// ---------------------------------------------------------------------------
// CURRENT SITUATION — update by hand when something happens in the news.
// ---------------------------------------------------------------------------
export const currentSituation = {
  headline: 'The situation',
  status: 'MONITORING',
  note: 'Developments are being observed. Further observation is planned.',
  updated: '2026-12-16', // YYYY-MM-DD
}

// ---------------------------------------------------------------------------
// FUNDING
// ---------------------------------------------------------------------------
export const funding = {
  // Real monthly goal shown as a progress bar. Set `raised` to a number
  // (e.g. 23) to show the bar; leave as null to hide it.
  goalLabel: 'Monthly hosting & coffee',
  goal: 60,
  raised: null as number | null,

  // Optional extra income channels. Leave null to hide.
  membershipUrl: null as string | null, // e.g. 'https://buymeacoffee.com/harryhh/membership'
  merchUrl: null as string | null, // e.g. a print-on-demand store

  tiers: [
    {
      id: 'deep-concern',
      price: '€3',
      title: 'Escalate to DEEP CONCERN',
      description: 'Upgrades the official concern level for one (1) situation of your choosing.',
    },
    {
      id: 'working-group',
      price: '€5',
      title: 'Fund a Working Group',
      description: 'Establishes a working group to establish a sub-working group. Minutes not included.',
    },
    {
      id: 'sponsor-committee',
      price: '€10',
      title: 'Sponsor a Committee',
      description: 'Your name listed as Contributing Partner and on a committee for a month. Leave your name in the message.',
    },
  ],
}

// Contributing Partners roll of honour. Add supporter names here (with consent).
export const contributors: string[] = []

// Committees sponsored by supporters — shown at the top of the committees list.
export const sponsoredCommittees: { name: string; sponsor: string }[] = []

// ---------------------------------------------------------------------------
// FAQ — rendered on the page and as FAQPage structured data.
// ---------------------------------------------------------------------------
export const faqs: { q: string; a: string }[] = [
  {
    q: 'Is the EU monitoring the situation?',
    a: 'Yes. The EU is monitoring the situation. It has been monitoring the situation continuously, and current projections indicate it will continue monitoring the situation indefinitely. Concern levels are being maintained at appropriate levels.',
  },
  {
    q: 'What does "monitoring the situation" mean?',
    a: '"Monitoring the situation" is a stock phrase in official statements from governments and international bodies, EU institutions included. It signals that someone is paying attention without committing to any particular action. Online it became a running joke for institutional inaction, along with relatives such as "deeply concerned" and "following developments closely".',
  },
  {
    q: 'Is this an official EU website?',
    a: 'No. This site is parody. It is not affiliated with the European Union, the European Commission or any other governmental or intergovernmental body. All statements, committees and statistics on it are fictional.',
  },
  {
    q: 'Are the threat level and Concern Index real?',
    a: 'No. All dashboard figures are randomly generated each visit. The only number that is guaranteed accurate is the number of situations being monitored: all of them.',
  },
  {
    q: 'Can I generate my own EU-style statement?',
    a: 'Yes. Use the Statement Generator to choose a topic (or type your own), set the concern severity and add stakeholder consultation, timeline or joint-statement paragraphs. You can copy the text, share a link to it or download it as an image.',
  },
  {
    q: 'Who made this?',
    a: `An independent developer, @${X_HANDLE} on X. The site is funded by readers through Buy Me a Coffee, which pays for hosting and for the coffee consumed by monitoring personnel.`,
  },
]

// Shown in the hero as the direct answer to the site's question.
export const directAnswer =
  'Yes. The EU is monitoring the situation. Monitoring is active, continuous and expected to continue indefinitely. No further action is planned at this time.'
