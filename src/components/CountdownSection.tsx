import { useEffect, useState } from 'react'
import { Counter } from './Counter'
import {
  BlushingSmileSticker,
  GoldSparkleSticker,
  RoseHeartSticker,
  SquiggleArrowLeft,
  SquiggleArrowRight,
  StarburstBadge,
} from './Icons'

const TARGET = new Date('2027-02-01T00:00:00Z').getTime()

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function computeTimeLeft(): TimeLeft {
  const now = Date.now()
  const diff = Math.max(0, TARGET - now)
  const totalSeconds = Math.floor(diff / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  return { days, hours, minutes, seconds }
}

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(computeTimeLeft)

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>

    const tick = () => {
      setTimeLeft(computeTimeLeft())
      const delay = 1000 - (Date.now() % 1000)
      timer = setTimeout(tick, Math.max(50, delay))
    }

    timer = setTimeout(tick, 1000 - (Date.now() % 1000))

    return () => {
      clearTimeout(timer)
    }
  }, [])

  return (
    <section
      id="home"
      aria-labelledby="countdown-heading"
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
      </div>

      <div className="relative z-10 w-full max-w-2xl mx-auto text-center flex flex-col items-center gap-gutter-md">
        <h1
          id="countdown-heading"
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
          className="inline-flex items-center justify-center gap-gutter-xs sm:gap-gutter-sm md:gap-gutter-md rounded-xl bg-surface-card p-gutter-md sm:px-gutter-lg sm:py-gutter-lg collage-shadow border border-border-subtle"
          role="timer"
          aria-label="Countdown to launch on 1 February 2027, midnight UTC"
        >
          <CountdownUnit value={timeLeft.days} label="Days" />
          <CountdownSeparator />
          <CountdownUnit value={timeLeft.hours} label="Hours" />
          <CountdownSeparator />
          <CountdownUnit value={timeLeft.minutes} label="Minutes" />
          <CountdownSeparator />
          <CountdownUnit value={timeLeft.seconds} label="Seconds" />
        </div>

        <p className="font-label text-label-sm text-ink-muted tabular-nums">
          1 February 2027, midnight UTC
        </p>

        <div className="flex lg:hidden flex-wrap items-center justify-center sm:justify-center gap-gutter-sm sm:gap-gutter-md pt-gutter-sm md:pt-gutter-md">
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

function CountdownSeparator() {
  return (
    <span
      className="font-display text-display-lg-mobile sm:text-display-lg text-rose-soft select-none leading-none pb-5 sm:pb-6"
      aria-hidden="true"
    >
      :
    </span>
  )
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center min-w-[60px] sm:min-w-[84px] rounded-lg bg-surface-raised border border-border-subtle/80 px-gutter-xs py-gutter-sm sm:px-gutter-md sm:py-gutter-md">
      <Counter
        value={value}
        minDigits={2}
        direction="down"
        duration={0.55}
        bounce={0.14}
        stagger={0.03}
        fade={0.32}
        padding={4}
        motionBlur
        intro
        tabular
        fontSize="inherit"
        className="font-display text-display-lg-mobile sm:text-display-lg text-ink-primary"
      />
      <span className="font-label text-[10px] sm:text-label-sm uppercase tracking-wider text-ink-muted mt-gutter-xs">
        {label}
      </span>
    </div>
  )
}
