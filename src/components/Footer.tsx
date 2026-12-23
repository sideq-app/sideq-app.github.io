import { BRAND } from '../config/links'
import { SideQLogoMark } from './Icons'

export function Footer() {
  return (
    <footer
      id="faq"
      className="md:hidden pt-gutter-md pb-gutter-sm border-t border-border-subtle flex flex-col items-center text-center gap-gutter-xs"
    >
      <a href="#home" className="inline-flex items-center gap-gutter-xs">
        <SideQLogoMark width={22} height={20} />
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
      </p>

      <p className="font-body text-label-sm text-ink-muted">Campus lore only.</p>
    </footer>
  )
}
