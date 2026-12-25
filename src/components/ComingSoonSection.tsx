import { BlushingSmileSticker, GoldSparkleSticker, RoseHeartSticker, StarburstBadge } from './Icons'

export function ComingSoonSection() {
  return (
    <section
      id="home"
      aria-labelledby="coming-soon-heading"
      className="relative flex flex-col items-center text-center pt-gutter-xs md:py-gutter-lg lg:py-gutter-xl"
    >
      <div className="relative z-10 w-full max-w-2xl mx-auto text-center flex flex-col items-center gap-gutter-md">
        <div className="flex items-center justify-center gap-gutter-sm" aria-hidden="true">
          <BlushingSmileSticker size={24} />
          <RoseHeartSticker size={24} />
          <GoldSparkleSticker size={24} />
          <BlushingSmileSticker size={24} />
        </div>

        <h1
          id="coming-soon-heading"
          className="font-display text-display-xl-mobile sm:text-display-xl text-ink-primary text-balance"
        >
          <span className="inline-flex flex-wrap items-center justify-center gap-x-gutter-xs sm:gap-x-gutter-sm gap-y-gutter-xs">
            <span>Meet ur</span>
            <StarburstBadge label="next" />
          </span>
          <br />
          <span>Sidequest!</span>
        </h1>

        <p className="font-body text-body-md sm:text-body-lg text-ink-muted max-w-xs sm:max-w-lg text-pretty">
          Anonymous likes. 24-hour chats. Zero receipts. The campus-only app everyone&apos;s talking about.
        </p>

        <div className="inline-flex items-center justify-center rounded-full sm:rounded-md bg-surface-card text-ink-primary border border-border-subtle px-gutter-lg py-gutter-sm shadow-sm">
          <span className="font-title text-title-lg leading-tight sm:leading-normal">
            Coming Soon
          </span>
        </div>

        <div className="rounded-lg bg-surface-card px-gutter-md py-gutter-sm collage-shadow border border-border-subtle">
          <p className="font-body text-label-sm text-ink-muted">
            your next sidequest is on campus.
          </p>
        </div>
      </div>
    </section>
  )
}
