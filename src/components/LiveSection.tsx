import { HeroSection } from './HeroSection'
import { type SiteMode } from '../hooks/useSiteConfig'

export function LiveSection(props: { mode: SiteMode }) {
  return <HeroSection mode={props.mode} />
}
