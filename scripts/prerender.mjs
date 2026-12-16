// Post-build: inject server-rendered HTML + structured data into dist/index.html
// and stamp the sitemap with today's date.
import { readFileSync, writeFileSync, rmSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath, pathToFileURL } from 'url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const serverEntry = resolve(root, 'dist-server/entry-server.js')

const { render, faqs, SITE_URL, SITE_NAME, X_URL, X_HANDLE, DONATE_URL, directAnswer } = await import(
  pathToFileURL(serverEntry).href
)

const today = new Date().toISOString().slice(0, 10)
const appHtml = render()

const person = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#author`,
  name: X_HANDLE,
  url: X_URL,
  sameAs: [X_URL, DONATE_URL],
}

const graph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      alternateName: ['EU Monitoring The Situation', 'Is the EU monitoring the situation'],
      description: directAnswer,
      inLanguage: 'en',
      publisher: { '@id': `${SITE_URL}/#author` },
    },
    person,
    {
      '@type': ['WebApplication', 'CreativeWork'],
      '@id': `${SITE_URL}/#app`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      description:
        'A satirical EU monitoring operations dashboard with threat levels, a Concern Index, committees and an EU-style statement generator.',
      applicationCategory: 'EntertainmentApplication',
      operatingSystem: 'All',
      genre: ['Satire', 'Parody', 'Humor'],
      isFamilyFriendly: true,
      inLanguage: 'en',
      dateModified: today,
      image: `${SITE_URL}/og-image.png`,
      author: { '@id': `${SITE_URL}/#author` },
      isPartOf: { '@id': `${SITE_URL}/#website` },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
}

const jsonLd = `<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, '\\u003c')}</script>`

const indexPath = resolve(dist, 'index.html')
let html = readFileSync(indexPath, 'utf8')
if (!html.includes('<div id="root"></div>')) throw new Error('prerender: root placeholder not found')
if (!html.includes('<!--structured-data-->')) throw new Error('prerender: structured-data placeholder not found')
html = html
  .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
  .replace('<!--structured-data-->', jsonLd)
writeFileSync(indexPath, html)

const sitemapPath = resolve(dist, 'sitemap.xml')
writeFileSync(
  sitemapPath,
  readFileSync(sitemapPath, 'utf8').replace(/<lastmod>[^<]*<\/lastmod>/, `<lastmod>${today}</lastmod>`),
)

rmSync(resolve(root, 'dist-server'), { recursive: true, force: true })
console.log(`Prerendered index.html (${(appHtml.length / 1024).toFixed(1)} KB of HTML), sitemap lastmod ${today}`)
