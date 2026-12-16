import { track as vercelTrack } from '@vercel/analytics'

type Props = Record<string, string | number | boolean | null>

// Thin wrapper so analytics never breaks the app (e.g. ad blockers, SSR).
export function track(event: string, props?: Props) {
  try {
    if (typeof window === 'undefined') return
    vercelTrack(event, props)
  } catch {
    // ignore
  }
}
