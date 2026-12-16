// Serves /s/<code>: the normal pre-rendered page, with meta tags (title, description,
// Open Graph image) and the sample statement swapped for the shared statement, so link
// previews on X, Bluesky, Discord, WhatsApp etc. show the specific statement.
import { decodeOptions, encodeOptions, statementTitle } from '../src/lib/share'
import { generateStatement } from '../src/lib/generator'
import { SITE_URL } from '../src/lib/site'
import { DEFAULT_OPTIONS } from '../src/lib/defaults'

export const config = { runtime: 'edge' }

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;')

function setMeta(html: string, attr: 'name' | 'property', key: string, value: string): string {
  const re = new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`)
  return html.replace(re, `$1${esc(value)}$2`)
}

export default async function handler(req: Request): Promise<Response> {
  const url = new URL(req.url)
  const code = url.searchParams.get('code') ?? ''
  const options = decodeOptions(code)

  const page = await fetch(new URL('/index.html', url.origin))
  let html = await page.text()

  if (!options) {
    return new Response(html, { status: 404, headers: { 'content-type': 'text/html; charset=utf-8' } })
  }

  const canonicalCode = encodeOptions(options)
  const shareUrl = `${SITE_URL}/s/${canonicalCode}`
  const ogImage = `${SITE_URL}/api/og?code=${canonicalCode}`
  const title = statementTitle(options)
  const statement = generateStatement(options)
  const description = statement.split('\n\n')[0].slice(0, 200)

  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)} | Is the EU Monitoring The Situation?</title>`)
  html = setMeta(html, 'name', 'description', description)
  for (const [attr, key, value] of [
    ['property', 'og:url', shareUrl],
    ['property', 'og:title', title],
    ['property', 'og:description', description],
    ['property', 'og:image', ogImage],
    ['property', 'og:image:alt', title],
    ['property', 'og:type', 'article'],
    ['name', 'twitter:url', shareUrl],
    ['name', 'twitter:title', title],
    ['name', 'twitter:description', description],
    ['name', 'twitter:image', ogImage],
    ['name', 'twitter:image:alt', title],
  ] as const) {
    html = setMeta(html, attr, key, value)
  }
  // Generated statements are near-duplicates of each other: consolidate ranking signals
  // (and any backlinks to shared statements) onto the homepage.
  html = html.replace(/<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${SITE_URL}/"`)

  // Replace the pre-rendered sample statement with this one, so the shared text is in the HTML.
  const toParas = (s: string) => s.split('\n\n').map((p) => `<p>${esc(p)}</p>`).join('')
  html = html.replace(toParas(generateStatement(DEFAULT_OPTIONS)), toParas(statement))

  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=0, s-maxage=86400, stale-while-revalidate=604800',
    },
  })
}
