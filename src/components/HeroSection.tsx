import { LINKS } from '../config/links'
import { useLatestRelease } from '../hooks/useLatestRelease'
import {
  BlushingSmileSticker,
  DemoStampBadge,
  GoldSparkleSticker,
  RoseHeartSticker,
  SquiggleArrowLeft,
  SquiggleArrowRight,
  StarburstBadge,
} from './Icons'

export function HeroSection() {
  const { release, primaryApkUrl } = useLatestRelease()
  const altArches = (['armeabi-v7a', 'x86_64'] as const).filter(
    (arch) =>
      release?.apkUrls[arch] && release.apkUrls[arch] !== primaryApkUrl,
  )
  const versionLabel = release
    ? release.buildNumber !== undefined
      ? `Version ${release.version} (Build ${release.buildNumber})`
      : `v${release.version}`
    : null

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex flex-col items-center text-center pt-gutter-xs md:py-gutter-lg lg:py-gutter-xl"
    >
      <SquiggleArrowLeft
        width={32}
        height={20}
        className="md:hidden absolute left-0 top-2 pointer-events-none"
      />
      <SquiggleArrowRight
        width={32}
        height={30}
        className="md:hidden absolute right-0 top-4 pointer-events-none"
      />

      <div className="hidden lg:block pointer-events-none" aria-hidden="true">
        <div className="absolute left-8 top-12 flex items-center">
          <div className="w-16 h-16 rounded-full border-2 border-surface-card collage-shadow z-10 bg-chip-bg flex items-center justify-center">
            <span
              className="material-symbols-outlined text-headline-lg text-brand-rose"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              favorite
            </span>
          </div>
          <div className="w-16 h-16 rounded-full border-2 border-surface-card collage-shadow -ml-4 mt-2 bg-surface-card flex items-center justify-center">
            <span
              className="material-symbols-outlined text-headline-lg text-gold-accent"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              auto_awesome
            </span>
          </div>
        </div>

        <div className="absolute left-0 top-44 max-w-[230px] rounded-lg bg-surface-card px-gutter-md py-gutter-md collage-shadow border border-border-subtle text-left">
          <p className="font-body text-label-sm text-ink-muted text-pretty">
            someone on campus already picked you.
          </p>
        </div>

        <SquiggleArrowLeft className="absolute left-64 top-60" />
      </div>

      <div className="hidden lg:block pointer-events-none" aria-hidden="true">
        <div className="absolute right-4 top-2 rounded-lg bg-surface-card px-gutter-lg py-gutter-md collage-shadow border border-border-subtle flex items-center gap-gutter-sm">
          <BlushingSmileSticker />
          <RoseHeartSticker highlight />
          <GoldSparkleSticker accent />
          <BlushingSmileSticker />
        </div>

        <div className="absolute right-20 top-36 flex items-center">
          <div className="w-12 h-12 rounded-full border-2 border-surface-card collage-shadow z-10 bg-surface-card flex items-center justify-center">
            <span
              className="material-symbols-outlined text-title-lg text-brand-rose"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              timer
            </span>
          </div>
          <div className="w-12 h-12 rounded-full border-2 border-surface-card collage-shadow -ml-3 mt-3 bg-chip-bg flex items-center justify-center">
            <span
              className="material-symbols-outlined text-title-lg text-chip-text"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              lock
            </span>
          </div>
        </div>

        <SquiggleArrowRight className="absolute right-2 top-40" />
        <DemoStampBadge />
      </div>

      <div className="relative z-10 w-full max-w-2xl mx-auto text-center flex flex-col items-center gap-gutter-md">
        <h1
          id="hero-heading"
          className="font-display text-display-xl-mobile sm:text-display-xl text-ink-primary text-balance pt-gutter-xs md:pt-0"
        >
          <span className="inline-flex flex-wrap items-center justify-center gap-x-gutter-xs sm:gap-x-gutter-sm gap-y-gutter-xs">
            <span>Meet ur</span>
            <StarburstBadge label="next" />
          </span>
          <br />
          <span>Sidequest!</span>
        </h1>

        <p className="font-body text-body-md sm:text-body-lg text-ink-muted max-w-xs sm:max-w-lg text-pretty">
          <span className="sm:hidden">Anonymous likes. 24-hour chats. Zero receipts. Campus-only.</span>
          <span className="hidden sm:inline">
            Anonymous likes. 24-hour chats. Zero receipts. The campus-only app everyone&apos;s talking about.
          </span>
        </p>

        <div
          id="download"
          className="w-full sm:w-auto flex flex-col sm:flex-row flex-wrap items-center justify-center gap-gutter-sm sm:gap-gutter-md pt-gutter-xs sm:pt-gutter-sm"
        >
          <a
            id="apk-download-link"
            href={primaryApkUrl}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm rounded-full sm:rounded-md bg-brand-rose sm:bg-surface-card text-light-on-primary sm:text-ink-primary border border-transparent sm:border-border-subtle px-gutter-lg py-gutter-sm rose-glow-shadow sm:shadow-sm transition-transform duration-state-change ease-state-change active:scale-[0.98] hover:bg-rose-hover sm:hover:bg-surface-card sm:hover:-translate-y-0.5 sm:hover:border-rose-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-rose"
          >
            <span
              className="material-symbols-outlined text-headline-md sm:text-headline-lg text-light-on-primary sm:text-ink-primary"
              aria-hidden="true"
            >
              android
            </span>
            <div className="text-left">
              <span className="hidden sm:block font-body text-label-sm text-ink-muted">
                Direct for Android
              </span>
              <span className="block font-title text-title-lg leading-tight sm:leading-normal">
                Download APK
              </span>
              <span className="sm:hidden block font-body text-label-sm text-light-on-primary opacity-90">
                Direct for Android
              </span>
            </div>
          </a>

          <a
            href={LINKS.webApp}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm rounded-full sm:rounded-md bg-surface-card border border-border-subtle text-ink-primary px-gutter-lg py-gutter-sm shadow-sm transition-transform duration-state-change ease-state-change active:scale-[0.98] sm:hover:-translate-y-0.5 hover:border-rose-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-rose"
          >
            <span
              className="material-symbols-outlined text-headline-md sm:text-headline-lg text-ink-primary"
              aria-hidden="true"
            >
              language
            </span>
            <div className="text-left">
              <span className="hidden sm:block font-body text-label-sm text-ink-muted">
                Open in Browser
              </span>
              <span className="block font-title text-title-lg leading-tight sm:leading-normal">
                Open Web App
              </span>
              <span className="sm:hidden block font-body text-label-sm text-ink-muted">
                Open in Browser
              </span>
            </div>
          </a>
        </div>

        {(versionLabel || altArches.length > 0) && (
          <div
            className="flex flex-col items-center gap-gutter-xs font-label text-label-sm text-ink-muted"
            aria-live="polite"
          >
            {versionLabel && (
              <p className="tabular-nums text-ink-muted">{versionLabel}</p>
            )}
            {altArches.length > 0 && (
              <div className="flex flex-wrap items-center justify-center gap-x-gutter-sm gap-y-gutter-xs">
                <span>Other APKs:</span>
                {altArches.map((arch) => (
                  <a
                    key={arch}
                    href={release!.apkUrls[arch]}
                    className="font-body text-label-sm text-ink-primary underline decoration-1 decoration-ink-muted underline-offset-2 hover:text-rose-hover hover:decoration-brand-rose focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-rose"
                  >
                    {arch}
                  </a>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="w-full flex lg:hidden flex-wrap items-center justify-between sm:justify-center gap-gutter-sm sm:gap-gutter-md pt-gutter-sm md:pt-gutter-md">
          <div className="rounded-lg bg-surface-card px-gutter-md py-gutter-sm collage-shadow border border-border-subtle">
            <p className="font-body text-label-sm text-ink-muted">
              someone on campus already picked you.
            </p>
          </div>
          <div
            className="rounded-lg bg-surface-card px-gutter-md py-gutter-sm collage-shadow border border-border-subtle flex items-center gap-gutter-xs sm:gap-gutter-sm"
            aria-hidden="true"
          >
            <BlushingSmileSticker size={18} />
            <RoseHeartSticker size={18} />
            <GoldSparkleSticker size={18} />
            <BlushingSmileSticker size={18} />
          </div>
        </div>
      </div>
    </section>
  )
}
