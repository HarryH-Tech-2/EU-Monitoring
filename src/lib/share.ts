// Encode/decode generator settings into a compact, URL-safe code so every
// generated statement has its own shareable URL: /s/<code>
// Pure functions only — shared by the browser app and the Vercel functions.

import type { StatementOptions } from './generator'

export const MAX_TOPIC_LENGTH = 60

interface Packed {
  t: string // topic
  s: number // severity 1-5
  f: number // flags bitmask: 1 stakeholder, 2 timeline, 4 joint statement
}

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str)
  let binary = ''
  bytes.forEach((b) => (binary += String.fromCharCode(b)))
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function fromBase64Url(code: string): string {
  const b64 = code.replace(/-/g, '+').replace(/_/g, '/')
  const binary = atob(b64 + '='.repeat((4 - (b64.length % 4)) % 4))
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0))
  return new TextDecoder().decode(bytes)
}

export function cleanTopic(topic: string): string {
  return topic.replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, MAX_TOPIC_LENGTH)
}

export function encodeOptions(o: StatementOptions): string {
  const packed: Packed = {
    t: cleanTopic(o.topic),
    s: o.severity,
    f: (o.includeStakeholder ? 1 : 0) | (o.includeTimeline ? 2 : 0) | (o.includeJointStatement ? 4 : 0),
  }
  return toBase64Url(JSON.stringify(packed))
}

export function decodeOptions(code: string): StatementOptions | null {
  try {
    if (!/^[A-Za-z0-9_-]{1,400}$/.test(code)) return null
    const p = JSON.parse(fromBase64Url(code)) as Partial<Packed>
    const topic = typeof p.t === 'string' ? cleanTopic(p.t) : ''
    const severity = Number(p.s)
    const flags = Number(p.f)
    if (!topic || !Number.isInteger(severity) || severity < 1 || severity > 5) return null
    if (!Number.isInteger(flags) || flags < 0 || flags > 7) return null
    return {
      topic,
      severity,
      includeStakeholder: (flags & 1) !== 0,
      includeTimeline: (flags & 2) !== 0,
      includeJointStatement: (flags & 4) !== 0,
    }
  } catch {
    return null
  }
}

export const severityLabels = ['NOTED', 'MONITORING', 'CONCERNED', 'DEEPLY CONCERNED', 'GRAVELY CONCERNED']

export function statementTitle(o: StatementOptions): string {
  return `Official EU-style statement on ${o.topic}: ${severityLabels[o.severity - 1]}`
}

export function shareTextFor(o: StatementOptions): string {
  return `The EU is now ${severityLabels[o.severity - 1].toLowerCase()} about ${o.topic}. Read the official* statement:`
}
