import { useEffect, useState } from 'react'
import {
  GITHUB_RELEASES_FALLBACK_URL,
  LINKS,
  VERSION_MANIFEST_URL,
  type GitHubRelease,
  type ReleaseInfo,
  type ReleaseManifest,
} from '../config/links'

const KNOWN_ARCHES = ['arm64-v8a', 'armeabi-v7a', 'x86_64'] as const

function parseVersionManifest(data: unknown): ReleaseInfo | null {
  if (typeof data !== 'object' || data === null) return null
  const candidate = data as Partial<ReleaseManifest>
  if (typeof candidate.version !== 'string') return null

  const apkUrls: Record<string, string> = {}
  if (candidate.apk_urls && typeof candidate.apk_urls === 'object') {
    for (const arch of KNOWN_ARCHES) {
      const url = candidate.apk_urls[arch]
      if (typeof url === 'string' && url.length > 0) {
        apkUrls[arch] = url
      }
    }
  }

  return {
    version: candidate.version.replace(/^v/i, ''),
    buildNumber:
      typeof candidate.build_number === 'number'
        ? candidate.build_number
        : undefined,
    releaseNotes:
      typeof candidate.release_notes === 'string'
        ? candidate.release_notes
        : undefined,
    apkUrls,
  }
}

function parseGitHubRelease(data: unknown): ReleaseInfo | null {
  if (typeof data !== 'object' || data === null) return null
  const candidate = data as Partial<GitHubRelease>
  if (typeof candidate.tag_name !== 'string') return null

  const apkUrls: Record<string, string> = {}
  if (Array.isArray(candidate.assets)) {
    for (const asset of candidate.assets) {
      const name = asset?.name
      const url = asset?.browser_download_url
      if (typeof name !== 'string' || typeof url !== 'string') continue
      if (!name.startsWith('sideq-') || !name.endsWith('.apk')) continue
      const arch = name.slice('sideq-'.length, -'.apk'.length)
      if ((KNOWN_ARCHES as readonly string[]).includes(arch)) {
        apkUrls[arch] = url
      }
    }
  }

  return {
    version: candidate.tag_name.replace(/^v/i, ''),
    releaseNotes:
      typeof candidate.body === 'string' && candidate.body.trim().length > 0
        ? candidate.body.trim()
        : undefined,
    apkUrls,
  }
}

async function fetchJsonWithTimeout(url: string, timeoutMs = 8000): Promise<unknown> {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const response = await fetch(url, {
      cache: 'no-store',
      signal: controller.signal,
    })
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }
    return await response.json()
  } finally {
    clearTimeout(timeout)
  }
}

let cachedRelease: ReleaseInfo | null = null
let inflightPromise: Promise<ReleaseInfo | null> | null = null

async function loadLatestRelease(): Promise<ReleaseInfo | null> {
  try {
    const manifestUrl = `${VERSION_MANIFEST_URL}?t=${Date.now()}`
    const manifest = await fetchJsonWithTimeout(manifestUrl)
    const parsed = parseVersionManifest(manifest)
    if (parsed) return parsed
  } catch {
    // Fallback to GitHub Releases API (e.g., if CORS blocks direct download redirect)
  }

  const release = await fetchJsonWithTimeout(GITHUB_RELEASES_FALLBACK_URL)
  return parseGitHubRelease(release)
}

export function useLatestRelease() {
  const [release, setRelease] = useState<ReleaseInfo | null>(cachedRelease)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (cachedRelease) {
      return
    }

    let cancelled = false
    if (!inflightPromise) {
      inflightPromise = loadLatestRelease().then((result) => {
        if (result) {
          cachedRelease = result
        }
        return result
      })
    }

    inflightPromise
      .then((result) => {
        if (!cancelled && result) {
          setRelease(result)
        }
      })
      .catch((err: unknown) => {
        inflightPromise = null
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : 'Failed to load release info',
          )
        }
      })

    return () => {
      cancelled = true
    }
  }, [])

  const primaryApkUrl = release?.apkUrls['arm64-v8a'] || LINKS.apkDownload

  return { release, primaryApkUrl, error }
}
