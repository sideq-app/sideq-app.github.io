import iconSvg from '../assets/icon.svg'
import { colors } from '../theme/colors'

export function SideQLogoMark({
  className = '',
  width = 36,
  height = 36,
}: {
  className?: string
  width?: number
  height?: number
}) {
  return (
    <img
      src={iconSvg}
      alt=""
      width={width}
      height={height}
      aria-hidden="true"
      className={className}
    />
  )
}

export function BlushingSmileSticker({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#F9D468" />
      <circle cx="7.5" cy="13.5" r="2" fill={colors.softRose} />
      <circle cx="16.5" cy="13.5" r="2" fill={colors.softRose} />
      <path d="M8.5 10C9 9.2 10 9.2 10.5 10" stroke={colors.text} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M13.5 10C14 9.2 15 9.2 15.5 10" stroke={colors.text} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M9 14.8C10.2 16.5 13.8 16.5 15 14.8" stroke={colors.text} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export function RoseHeartSticker({
  size = 24,
  highlight = false,
}: {
  size?: number
  highlight?: boolean
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 20.5C12 20.5 3.5 15.1 3.5 8.8C3.5 5.9 5.8 3.5 8.6 3.5C10.3 3.5 11.4 4.4 12 5.7C12.6 4.4 13.7 3.5 15.4 3.5C18.2 3.5 20.5 5.9 20.5 8.8C20.5 15.1 12 20.5 12 20.5Z"
        fill={colors.rose}
      />
      {highlight && (
        <path d="M15 7.5C16.2 7.5 17 8.4 17 9.5" stroke={colors.background} strokeWidth="1.5" strokeLinecap="round" />
      )}
    </svg>
  )
}

export function GoldSparkleSticker({
  size = 24,
  accent = false,
}: {
  size?: number
  accent?: boolean
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2L14.2 8.8L21 11L14.2 13.2L12 20L9.8 13.2L3 11L9.8 8.8L12 2Z" fill={colors.gold} />
      {accent && (
        <path d="M19 3L19.8 5.2L22 6L19.8 6.8L19 9L18.2 6.8L16 6L18.2 5.2L19 3Z" fill={colors.rose} />
      )}
    </svg>
  )
}

export function HeartEyesSticker({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#F9D468" />
      <path
        d="M8.5 11.2C8.5 11.2 6.2 9.8 6.2 8.2C6.2 7.4 6.8 6.8 7.5 6.8C8 6.8 8.3 7.1 8.5 7.5C8.7 7.1 9 6.8 9.5 6.8C10.2 6.8 10.8 7.4 10.8 8.2C10.8 9.8 8.5 11.2 8.5 11.2Z"
        fill={colors.rose}
      />
      <path
        d="M15.5 11.2C15.5 11.2 13.2 9.8 13.2 8.2C13.2 7.4 13.8 6.8 14.5 6.8C15 6.8 15.3 7.1 15.5 7.5C15.7 7.1 16 6.8 16.5 6.8C17.2 6.8 17.8 7.4 17.8 8.2C17.8 9.8 15.5 11.2 15.5 11.2Z"
        fill={colors.rose}
      />
      <path d="M8.5 14.2C9.8 16.8 14.2 16.8 15.5 14.2" stroke={colors.text} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export function SquiggleArrowLeft({
  className = '',
  width = 44,
  height = 24,
}: {
  className?: string
  width?: number
  height?: number
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 44 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M41 6C34 15 24 18 18 14C14 11 16 6 20 8C24 10 21 17 13 18C7 19 4 16 2 14M2 14L7 12M2 14L4 19"
        stroke={colors.rose}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function SquiggleArrowRight({
  className = '',
  width = 46,
  height = 44,
}: {
  className?: string
  width?: number
  height?: number
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 46 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M40 40C39 28 31 20 22 22C16 23 15 29 20 30C25 31 27 22 19 15C13 10 7 9 4 9M4 9L9 5M4 9L9 13"
        stroke={colors.rose}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function StarburstBadge({ label }: { label: string }) {
  return (
    <span className="relative inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 align-middle">
      <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
        <path
          d="M32 2C35.2 2 37.8 5.4 40.7 6.3C43.7 7.3 47.7 5.8 50.1 7.8C52.6 9.8 52.3 14 54.1 16.5C55.9 19 59.8 20.3 60.8 23.3C61.8 26.2 59.3 29.7 59.3 32.9C59.3 36.1 61.8 39.6 60.8 42.5C59.8 45.5 55.9 46.8 54.1 49.3C52.3 51.8 52.6 56 50.1 58C47.7 60 43.7 58.5 40.7 59.5C37.8 60.4 35.2 63.8 32 63.8C28.8 63.8 26.2 60.4 23.3 59.5C20.3 58.5 16.3 60 13.9 58C11.4 56 11.7 51.8 9.9 49.3C8.1 46.8 4.2 45.5 3.2 42.5C2.2 39.6 4.7 36.1 4.7 32.9C4.7 29.7 2.2 26.2 3.2 23.3C4.2 20.3 8.1 19 9.9 16.5C11.7 14 11.4 9.8 13.9 7.8C16.3 5.8 20.3 7.3 23.3 6.3C26.2 5.4 28.8 2 32 2Z"
          fill={colors.rose}
        />
      </svg>
      <span className="absolute font-display text-title-lg sm:text-headline-md text-light-on-primary -rotate-6">
        {label}
      </span>
    </span>
  )
}

export function DemoStampBadge() {
  return (
    <div className="absolute right-28 top-56 w-24 h-24 flex items-center justify-center">
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <path
            id="demoStampCircle"
            d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
          />
        </defs>
        <circle cx="50" cy="50" r="46" fill="none" stroke={colors.text} strokeWidth="1.2" />
        <circle cx="50" cy="50" r="24" fill="none" stroke={colors.text} strokeWidth="1" />
        <text
          fill={colors.text}
          fontSize="8.5"
          fontFamily="Sometype Mono, monospace"
          fontWeight="700"
          letterSpacing="2.2"
        >
          <textPath href="#demoStampCircle" startOffset="0%">
            WATCH DEMO • 24HR TIMER •
          </textPath>
        </text>
        <polygon points="45,41 45,59 60,50" fill={colors.text} />
      </svg>
    </div>
  )
}

