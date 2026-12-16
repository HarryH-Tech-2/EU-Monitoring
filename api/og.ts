// Dynamic Open Graph image for a shared statement: /api/og?code=<code>
import { ImageResponse } from '@vercel/og'
import { decodeOptions, severityLabels } from '../src/lib/share'
import { generateStatement } from '../src/lib/generator'

export const config = { runtime: 'edge' }

type Node = { type: string; props: Record<string, unknown> }
const h = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
  type,
  props: { style, children },
})

export default function handler(req: Request) {
  const code = new URL(req.url).searchParams.get('code') ?? ''
  const o = decodeOptions(code)
  const topic = o?.topic ?? 'the situation'
  const level = o ? severityLabels[o.severity - 1] : 'MONITORING'
  const firstSentence = o ? generateStatement(o).split('. ')[0] + '.' : 'The EU is monitoring the situation.'

  const element = h(
    'div',
    {
      width: 1200,
      height: 630,
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: '#0a0e14',
      padding: '56px 64px',
      fontFamily: 'monospace',
      border: '2px solid #1a2530',
    },
    [
      h('div', { display: 'flex', alignItems: 'center', color: '#00ff88', fontSize: 26, letterSpacing: 2 }, [
        h('div', { width: 16, height: 16, borderRadius: 8, backgroundColor: '#00ff88', marginRight: 16 }),
        'OFFICIAL* STATEMENT • MONITORING OPERATIONS',
      ]),
      h(
        'div',
        { display: 'flex', maxWidth: 1068, marginTop: 40, color: '#f3f4f6', fontSize: topic.length > 30 ? 50 : 62, fontWeight: 700, lineHeight: 1.15 },
        `Re: ${topic}`,
      ),
      h('div', { display: 'flex', marginTop: 28, color: '#9ca3af', fontSize: 28, lineHeight: 1.4, maxWidth: 1068 }, firstSentence),
      h('div', { display: 'flex', flexGrow: 1 }),
      h('div', { display: 'flex', width: 1068, alignItems: 'center', justifyContent: 'space-between' }, [
        h(
          'div',
          {
            display: 'flex',
            color: '#ff4444',
            border: '4px solid #ff4444',
            padding: '10px 22px',
            fontSize: 34,
            fontWeight: 700,
            transform: 'rotate(-4deg)',
          },
          level,
        ),
        h('div', { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', color: '#6b7280', fontSize: 22 }, [
          h('div', { display: 'flex', color: '#00ff88' }, 'istheeumonitoringthesituation.com'),
          h('div', { display: 'flex', marginTop: 6 }, '*parody. not affiliated with the EU'),
        ]),
      ]),
    ],
  )

  return new ImageResponse(element as unknown as React.ReactElement, {
    width: 1200,
    height: 630,
    headers: { 'cache-control': 'public, max-age=86400, s-maxage=31536000, immutable' },
  })
}
