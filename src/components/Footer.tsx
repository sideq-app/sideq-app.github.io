import { BRAND, LINKS } from '../config/links'
import { SideQLogoMark } from './Icons'

export function Footer() {
  return (
    <footer
      className="pt-gutter-md pb-gutter-sm md:py-gutter-lg border-t border-border-subtle flex flex-col items-center text-center gap-gutter-xs"
    >
      <a href="#home" className="inline-flex items-center gap-gutter-xs">
        <SideQLogoMark width={24} height={24} />
        <span className="font-display text-headline-md text-ink-primary">{BRAND.name}</span>
      </a>

      <p className="font-body text-label-sm text-ink-muted">
        <a href="#how-it-works" className="hover:text-rose-hover">
          How It Works
        </a>
        <span> • </span>
        <a href="#faq" className="hover:text-rose-hover">
          FAQ
        </a>
        <span> • </span>
        <a href="#campus" className="hover:text-rose-hover">
          Privacy
        </a>
        <span> • </span>
        <a
          href={LINKS.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-rose-hover"
        >
          Support (@app.sideq)
        </a>
      </p>

      <p className="font-body text-label-sm text-ink-muted">Campus lore only.</p>
    </footer>
  )
}
