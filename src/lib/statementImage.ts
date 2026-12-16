// Renders a statement as an "official letterhead" PNG using a canvas.
import { SITE_URL } from './site'

const W = 1080
const H = 1350
const PAD = 80

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/)
  const lines: string[] = []
  let line = ''
  for (const word of words) {
    const test = line ? `${line} ${word}` : word
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line)
      line = word
    } else {
      line = test
    }
  }
  if (line) lines.push(line)
  return lines
}

export function renderStatementImage(opts: {
  heading: string
  subheading: string
  body: string
  reference: string
  stamp?: string
}): Promise<Blob | null> {
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  if (!ctx) return Promise.resolve(null)

  // Paper
  ctx.fillStyle = '#f5f3ec'
  ctx.fillRect(0, 0, W, H)

  // Letterhead band
  ctx.fillStyle = '#0a0e14'
  ctx.fillRect(0, 0, W, 170)
  // Radar rings
  ctx.strokeStyle = '#00ff88'
  for (const [r, a] of [[42, 0.3], [28, 0.5], [14, 0.8]] as const) {
    ctx.globalAlpha = a
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(PAD + 45, 85, r, 0, Math.PI * 2)
    ctx.stroke()
  }
  ctx.globalAlpha = 1
  ctx.fillStyle = '#00ff88'
  ctx.beginPath()
  ctx.arc(PAD + 45, 85, 5, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#00ff88'
  ctx.font = 'bold 34px Consolas, "Courier New", monospace'
  ctx.fillText('MONITORING OPERATIONS', PAD + 120, 78)
  ctx.fillStyle = '#9ca3af'
  ctx.font = '22px Consolas, "Courier New", monospace'
  ctx.fillText('Directorate-General for Continuous Observation', PAD + 120, 115)

  // Reference line
  ctx.fillStyle = '#4b5563'
  ctx.font = '20px Consolas, "Courier New", monospace'
  ctx.fillText(opts.reference, PAD, 230)
  ctx.fillText(new Date().toISOString().slice(0, 10), W - PAD - ctx.measureText('0000-00-00').width, 230)

  // Heading
  ctx.fillStyle = '#111827'
  ctx.font = 'bold 40px Georgia, "Times New Roman", serif'
  let y = 310
  for (const l of wrap(ctx, opts.heading, W - PAD * 2)) {
    ctx.fillText(l, PAD, y)
    y += 50
  }
  ctx.fillStyle = '#6b7280'
  ctx.font = 'italic 24px Georgia, "Times New Roman", serif'
  ctx.fillText(opts.subheading, PAD, y + 4)
  y += 50

  // Rule
  ctx.fillStyle = '#d1d5db'
  ctx.fillRect(PAD, y, W - PAD * 2, 2)
  y += 50

  // Body, shrinking the font if needed to fit
  const paragraphs = opts.body.split('\n\n')
  let size = 27
  const fits = (s: number) => {
    ctx.font = `${s}px Georgia, "Times New Roman", serif`
    let h = 0
    for (const p of paragraphs) h += wrap(ctx, p, W - PAD * 2).length * s * 1.45 + s * 0.8
    return h < H - y - 300
  }
  while (size > 16 && !fits(size)) size--
  ctx.font = `${size}px Georgia, "Times New Roman", serif`
  ctx.fillStyle = '#1f2937'
  for (const p of paragraphs) {
    for (const l of wrap(ctx, p, W - PAD * 2)) {
      ctx.fillText(l, PAD, y)
      y += size * 1.45
    }
    y += size * 0.8
  }

  // Stamp
  if (opts.stamp) {
    ctx.save()
    ctx.translate(W - 260, H - 210)
    ctx.rotate(-0.18)
    ctx.strokeStyle = 'rgba(200, 30, 30, 0.75)'
    ctx.lineWidth = 5
    ctx.font = 'bold 30px Consolas, "Courier New", monospace'
    const tw = ctx.measureText(opts.stamp).width
    ctx.strokeRect(-tw / 2 - 20, -36, tw + 40, 56)
    ctx.fillStyle = 'rgba(200, 30, 30, 0.75)'
    ctx.fillText(opts.stamp, -tw / 2, 4)
    ctx.restore()
  }

  // Footer
  ctx.fillStyle = '#0a0e14'
  ctx.fillRect(0, H - 80, W, 80)
  ctx.fillStyle = '#00ff88'
  ctx.font = '22px Consolas, "Courier New", monospace'
  ctx.fillText(SITE_URL.replace('https://', ''), PAD, H - 32)
  ctx.fillStyle = '#9ca3af'
  const p = 'PARODY • NOT AN OFFICIAL EU DOCUMENT'
  ctx.fillText(p, W - PAD - ctx.measureText(p).width, H - 32)

  return new Promise((resolve) => canvas.toBlob((b) => resolve(b), 'image/png'))
}

export async function downloadOrShareImage(blob: Blob, filename: string, shareText: string) {
  const file = new File([blob], filename, { type: 'image/png' })
  const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean }
  if (nav.canShare && nav.canShare({ files: [file] }) && /Mobi|Android/i.test(navigator.userAgent)) {
    try {
      await nav.share({ files: [file], text: shareText })
      return
    } catch {
      // fall through to download
    }
  }
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
