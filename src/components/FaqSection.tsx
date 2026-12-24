import { useState } from 'react'
import { LINKS } from '../config/links'

const FAQ_ITEMS = [
  {
    question: 'Who can join?',
    answer:
      'SideQ is built for college students. Sign in with your campus account to discover and join sidequests happening around your campus.',
  },
  {
    question: 'Is it free?',
    answer: 'Yes, SideQ is completely free to download and use.',
  },
  {
    question: 'Will others know who I am?',
    answer:
      'Your identity stays private until you choose to reveal it. You control what you share and who you connect with on each sidequest.',
  },
  {
    question: 'What happens after 24 hours?',
    answer:
      'Posts and sidequests expire after 24 hours to keep the feed fresh and focused on what is happening right now.',
  },
  {
    question: 'How do I delete my account?',
    answer:
      'You can request account deletion directly from the app settings, or reach out to us on Instagram @app.sideq for help.',
  },
] as const

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index))
  }

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="w-full max-w-3xl mx-auto py-gutter-xl md:py-section flex flex-col gap-gutter-lg"
    >
      <div className="text-center flex flex-col gap-gutter-xs">
        <h2
          id="faq-heading"
          className="font-display text-headline-lg md:text-display-sm text-ink-primary"
        >
          FAQ
        </h2>
        <p className="font-body text-body-md text-ink-muted">
          Quick answers about SideQ.
        </p>
      </div>

      <div className="flex flex-col gap-gutter-sm">
        {FAQ_ITEMS.map((item, index) => {
          const isOpen = openIndex === index
          const panelId = `faq-panel-${index}`
          const buttonId = `faq-button-${index}`

          return (
            <div
              key={item.question}
              className="rounded-md bg-surface-raised border border-border-subtle overflow-hidden transition-colors duration-state-change ease-state-change hover:border-rose-soft"
            >
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between gap-gutter-md px-gutter-md md:px-gutter-lg py-gutter-md text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-rose"
              >
                <span className="font-label text-title-md text-ink-primary">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className={`material-symbols-outlined text-title-lg text-brand-rose shrink-0 transition-transform duration-state-change ease-state-change ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                >
                  expand_more
                </span>
              </button>

              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="px-gutter-md md:px-gutter-lg pb-gutter-md font-body text-body-md text-ink-muted"
                >
                  {item.answer}
                </div>
              )}
            </div>
          )
        })}
      </div>

      <p className="text-center font-body text-body-sm text-ink-muted">
        Need help? DM us on Instagram{' '}
        <a
          href={LINKS.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="font-label text-brand-rose hover:text-rose-hover underline underline-offset-2"
        >
          @app.sideq
        </a>
        .
      </p>
    </section>
  )
}
