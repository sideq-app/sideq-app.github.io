import { useLatestRelease } from '../hooks/useLatestRelease'
import { type SiteMode } from '../hooks/useSiteConfig'
import { HeartEyesSticker } from './Icons'

export function ShowcaseSection({ mode }: { mode: SiteMode }) {
  const { primaryApkUrl } = useLatestRelease()
  const showDownload = mode === 'live'
  return (
    <section
      id="how-it-works"
      aria-label="SideQ highlights"
      className="grid grid-cols-1 md:grid-cols-3 md:items-end gap-gutter-lg md:gap-gutter-xl md:pt-gutter-xl"
    >
      <article className="rounded-lg bg-surface-raised border border-border-subtle p-gutter-lg flex items-center gap-gutter-md md:rounded-none md:bg-transparent md:border-0 md:p-0 md:pb-gutter-xl md:flex-col md:items-start md:gap-0">        <div>
          <p className="font-display text-display-lg-mobile sm:text-display-lg text-ink-primary tabular-nums mb-gutter-xs">
            24 hrs
          </p>
          <p className="font-body text-body-md text-ink-muted max-w-xs text-pretty">
            Every chat disappears after 24 hours. Zero receipts.
          </p>
        </div>
      </article>

      <article id="campus" className="relative flex flex-col items-center pt-gutter-lg md:pt-gutter-xl">
        <div className="relative z-20 flex items-center -mb-6 md:-mb-7" aria-hidden="true">
          <div className="w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-border-subtle bg-surface-card shadow-sm flex items-center justify-center">
            <span
              className="material-symbols-outlined text-title-lg md:text-headline-md text-ink-primary"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              lock
            </span>
          </div>
          <div className="w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-border-subtle bg-surface-card shadow-sm -ml-3 flex items-center justify-center">
            <span
              className="material-symbols-outlined text-title-lg md:text-headline-md text-gold-accent"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              auto_awesome
            </span>
          </div>
          <div className="w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-border-subtle bg-surface-card shadow-sm -ml-3 flex items-center justify-center">
            <span
              className="material-symbols-outlined text-title-lg md:text-headline-md text-brand-rose"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              favorite
            </span>
          </div>
          <div className="h-12 px-gutter-md md:w-14 md:h-14 md:px-0 rounded-full border-2 border-surface-card bg-chip-bg shadow-sm -ml-2 md:-ml-3 flex items-center justify-center">
            <span className="font-display text-title-lg text-chip-text tabular-nums">1K+</span>
          </div>
        </div>

        <div className="w-full md:max-w-[300px] bg-brand-rose text-light-on-primary rounded-t-full rounded-b-lg md:rounded-b-none pt-12 md:pt-14 pb-gutter-xl px-gutter-xl text-center flex flex-col items-center gap-gutter-md md:gap-gutter-lg">
          <h2 className="font-body text-headline-md text-light-on-primary text-balance leading-snug">
            Campus-only. Anonymous. No cringe.
          </h2>
          {showDownload && (
            <a
              href={primaryApkUrl}
              className="inline-flex items-center justify-center rounded-full border border-surface-card px-gutter-xl py-gutter-sm font-label text-label-lg text-light-on-primary transition-colors duration-state-change ease-state-change hover:bg-rose-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-surface-card"
            >
              Get the App
            </a>
          )}
        </div>
      </article>

      <article
        aria-label="Live vibe preview"
        className="relative rounded-lg bg-surface-raised border border-border-subtle p-gutter-lg flex flex-col gap-gutter-md md:rounded-none md:bg-transparent md:border-0 md:p-0 md:pt-gutter-lg md:flex-row md:justify-end"
      >
        <div className="flex md:hidden items-center justify-between gap-gutter-sm">
          <div className="inline-flex items-center gap-gutter-xs rounded-full bg-brand-rose text-light-on-primary px-gutter-md py-gutter-xs rose-glow-shadow">
            <span className="material-symbols-outlined text-label-lg text-light-on-primary" aria-hidden="true">
              timer
            </span>
            <span className="font-mono text-mono-sm text-light-on-primary tabular-nums">
              23:59:12 left
            </span>
          </div>

          <div className="w-11 h-11 rounded-full bg-brand-rose collage-shadow flex items-center justify-center" aria-hidden="true">
            <HeartEyesSticker size={24} />
          </div>
        </div>

        <div className="md:hidden rounded-md bg-surface-card border border-border-subtle p-gutter-md collage-shadow flex items-center gap-gutter-sm">
          <div className="w-10 h-10 rounded-full bg-chip-bg flex items-center justify-center shrink-0" aria-hidden="true">
            <span
              className="material-symbols-outlined text-title-lg text-brand-rose"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              favorite
            </span>
          </div>
          <div className="min-w-0">
            <p className="font-title text-label-lg text-ink-primary">new sidequest unlocked!</p>
            <p className="font-body text-label-sm text-ink-muted">Tap to start your 24h anonymous chat</p>
          </div>
        </div>

        <div className="hidden md:flex relative w-full max-w-[300px] justify-center">
          <div className="w-64 h-64 rounded-t-full bg-surface-raised border border-border-subtle overflow-hidden relative flex flex-col items-center justify-center gap-gutter-sm px-gutter-md pt-gutter-lg">
            <div className="inline-flex items-center gap-gutter-xs rounded-full bg-brand-rose text-light-on-primary px-gutter-md py-gutter-xs shadow-sm">
              <span className="material-symbols-outlined text-label-lg text-light-on-primary" aria-hidden="true">
                timer
              </span>
              <span className="font-mono text-mono-sm text-light-on-primary tabular-nums">
                23:59:12 left
              </span>
            </div>

            <div className="w-full rounded-md bg-surface-card border border-border-subtle p-gutter-sm collage-shadow flex items-center gap-gutter-xs">
              <div className="w-8 h-8 rounded-full bg-chip-bg flex items-center justify-center shrink-0" aria-hidden="true">
                <span
                  className="material-symbols-outlined text-title-lg text-brand-rose"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  favorite
                </span>
              </div>
              <div className="min-w-0 text-left">
                <p className="font-title text-label-sm text-ink-primary">new sidequest!</p>
                <p className="font-body text-label-sm text-ink-muted">24h anonymous chat</p>
              </div>
            </div>
          </div>

          <div
            className="absolute left-2 bottom-16 w-14 h-14 rounded-full bg-surface-card collage-shadow border border-border-subtle flex items-center justify-center"
            aria-hidden="true"
          >
            <span
              className="material-symbols-outlined text-headline-lg text-brand-rose"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              chat_bubble
            </span>
            <span
              className="material-symbols-outlined text-label-sm text-light-on-primary absolute -mt-0.5"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              favorite
            </span>
          </div>

          <div
            className="absolute right-2 top-4 w-14 h-14 rounded-full bg-brand-rose collage-shadow flex items-center justify-center"
            aria-hidden="true"
          >
            <HeartEyesSticker size={30} />
          </div>
        </div>
      </article>
    </section>
  )
}
