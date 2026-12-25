import {
  BlushingSmileSticker,
  DemoStampBadge,
  GoldSparkleSticker,
  RoseHeartSticker,
  SquiggleArrowLeft,
  SquiggleArrowRight,
  StarburstBadge,
} from './Icons'

export function ComingSoonSection() {
  return (
    <section
      id="home"
      aria-labelledby="coming-soon-heading"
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
            your next sidequest is on campus.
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
          id="coming-soon-heading"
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

        <div className="inline-flex items-center justify-center rounded-full sm:rounded-md bg-surface-card text-ink-primary border border-border-subtle px-gutter-lg py-gutter-sm shadow-sm">
          <span className="font-title text-title-lg leading-tight sm:leading-normal">
            Coming Soon
          </span>
        </div>

        <div className="w-full flex lg:hidden flex-wrap items-center justify-between sm:justify-center gap-gutter-sm sm:gap-gutter-md pt-gutter-sm md:pt-gutter-md">
          <div className="rounded-lg bg-surface-card px-gutter-md py-gutter-sm collage-shadow border border-border-subtle">
            <p className="font-body text-label-sm text-ink-muted">
              your next sidequest is on campus.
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
