import { useEffect, useState } from 'react'

export type SiteMode = 'coming_soon' | 'countdown' | 'live'

export interface SiteConfig {
  mode: SiteMode
}

function parseSiteConfig(data: unknown): SiteConfig | null {
  if (typeof data !== 'object' || data === null) return null
  const candidate = data as Partial<SiteConfig>
  if (typeof candidate.mode !== 'string') return null

  const mode = candidate.mode as SiteMode
  if (mode !== 'coming_soon' && mode !== 'countdown' && mode !== 'live') return null
  return { mode }
}

async function loadSiteConfig(): Promise<SiteConfig> {
  const url = `${import.meta.env.BASE_URL}site-config.json?t=${Date.now()}`
  const response = await fetch(url, { cache: 'no-store' })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const data = await response.json()
  const parsed = parseSiteConfig(data)
  if (!parsed) throw new Error('Invalid site config')
  return parsed
}

function getModeFallback(): SiteMode {
  const now = Date.now()
  const target = new Date('2027-02-01T00:00:00Z').getTime()
  if (now >= target) return 'live'
  return 'countdown'
}

export function useSiteConfig() {
  const [mode, setMode] = useState<SiteMode>('coming_soon')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    setLoading(true)
    setError(null)

    loadSiteConfig()
      .then((config) => {
        if (!cancelled) {
          setMode(config.mode)
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'site config error')
          setMode(getModeFallback())
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [])

  return { mode, loading, error }
}
