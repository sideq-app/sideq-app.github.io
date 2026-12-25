import { useState } from 'react'
import { BRAND } from '../config/links'
import { useLatestRelease } from '../hooks/useLatestRelease'
import { SideQLogoMark } from './Icons'
import { type SiteMode } from '../hooks/useSiteConfig'

const NAV_ITEMS = [
  { label: 'Home', href: '#home', active: true },
  { label: 'FAQ', href: '#faq', active: false },
] as const

export function Header({ mode }: { mode: SiteMode }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { primaryApkUrl } = useLatestRelease()

  const showDownload = mode === 'live'

  return (
    <header className="sticky top-0 z-30 w-full bg-page-bg border-b border-border-subtle px-gutter-md py-gutter-sm md:static md:border-b-0 md:px-0 md:py-gutter-sm">
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm md:gap-gutter-md">
        <a
          href="#home"
          className="inline-flex items-center gap-gutter-xs md:gap-gutter-sm group rounded-full pr-gutter-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-rose"
        >
          <SideQLogoMark
            width={32}
            height={32}
            className="shrink-0 md:w-9 md:h-9 transition-transform duration-state-change ease-state-change group-hover:scale-105"
          />
          <span className="font-display text-headline-lg text-ink-primary tracking-tight">
            {BRAND.name}
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex order-3 lg:order-2 w-full lg:w-auto justify-center"
        >
          <div className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-surface-raised p-gutter-xs border border-border-subtle">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={item.active ? 'page' : undefined}
                className={
                  item.active
                    ? 'rounded-full bg-brand-rose text-light-on-primary px-gutter-md sm:px-gutter-lg py-gutter-xs font-label text-label-sm transition-colors duration-state-change ease-state-change hover:bg-rose-hover whitespace-nowrap'
                    : 'rounded-full px-gutter-sm sm:px-gutter-md py-gutter-xs font-label text-label-sm text-ink-primary transition-colors duration-state-change ease-state-change hover:text-rose-hover whitespace-nowrap'
                }
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>

        <div className="flex items-center gap-gutter-sm order-2 lg:order-3">
          {showDownload && (
            <a
              href={primaryApkUrl}
              className="inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-gutter-md py-gutter-xs font-label text-label-sm md:px-gutter-lg md:py-gutter-sm md:text-label-lg transition-transform duration-state-change ease-state-change active:scale-95 md:hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-rose"
            >
              <span className="md:hidden">Get App</span>
              <span className="hidden md:inline">Download App</span>
            </a>
          )}

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-raised border border-border-subtle text-ink-primary transition-colors duration-state-change ease-state-change hover:border-rose-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-rose"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {menuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav-drawer" aria-label="Mobile navigation" className="md:hidden pt-gutter-sm pb-gutter-xs">
          <div className="grid grid-cols-2 gap-gutter-xs rounded-md bg-surface-raised p-gutter-xs border border-border-subtle">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={
                  item.active
                    ? 'rounded-sm bg-brand-rose text-light-on-primary px-gutter-sm py-gutter-xs text-center font-label text-label-sm'
                    : 'rounded-sm px-gutter-sm py-gutter-xs text-center font-label text-label-sm text-ink-primary hover:text-rose-hover'
                }
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
