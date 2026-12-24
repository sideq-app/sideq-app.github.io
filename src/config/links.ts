export const BRAND = {
  name: 'SideQ',
  tagline: 'meet ur next sidequest',
} as const

export const LINKS = {
  apkDownload:
    'https://github.com/sideq-app/sideq-app.github.io/releases/latest/download/sideq-arm64-v8a.apk',
  webApp: 'https://sideq.pages.dev',
  instagram: 'https://www.instagram.com/app.sideq',
} as const

export const VERSION_MANIFEST_URL =
  'https://github.com/sideq-app/sideq-app.github.io/releases/latest/download/version.json'

export const GITHUB_RELEASES_FALLBACK_URL =
  'https://api.github.com/repos/sideq-app/sideq-app.github.io/releases/latest'

export interface ReleaseManifest {
  version: string
  build_number?: number
  apk_urls?: Record<string, string>
  release_notes?: string
}

export interface GitHubRelease {
  tag_name: string
  body?: string
  assets?: Array<{ name: string; browser_download_url: string }>
}

export interface ReleaseInfo {
  version: string
  buildNumber?: number
  releaseNotes?: string
  apkUrls: Record<string, string>
}
