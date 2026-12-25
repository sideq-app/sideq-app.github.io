import { FaqSection } from './components/FaqSection'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { ComingSoonSection } from './components/ComingSoonSection'
import { CountdownSection } from './components/CountdownSection'
import { LiveSection } from './components/LiveSection'
import { ShowcaseSection } from './components/ShowcaseSection'
import { useSiteConfig } from './hooks/useSiteConfig'

export function App() {
  const { mode } = useSiteConfig()

  return (
    <div className="bg-page-bg text-ink-primary min-h-screen antialiased selection:bg-chip-bg selection:text-chip-text">
      <div className="min-h-screen flex flex-col justify-between max-w-md md:max-w-6xl mx-auto md:px-gutter-lg md:pt-gutter-lg pb-0 overflow-x-clip">
        <Header mode={mode} />
        <main className="flex-1 flex flex-col justify-between gap-gutter-xl md:gap-0 px-gutter-md md:px-0 pt-gutter-lg md:pt-gutter-xl lg:pt-section pb-gutter-xl md:pb-0">
          {mode === 'coming_soon' && <ComingSoonSection />}
          {mode === 'countdown' && <CountdownSection />}
          {mode === 'live' && <LiveSection mode={mode} />}
          <ShowcaseSection mode={mode} />
          <FaqSection />
          <Footer />
        </main>
      </div>
    </div>
  )
}

export default App
