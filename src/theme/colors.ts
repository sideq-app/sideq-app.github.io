export const colors = {
  background: '#FFF8F5',
  surface: '#FFFFFF',
  surfaceRaised: '#FFF1EC',
  border: '#F0DDD5',
  rose: '#E8567F',
  roseLink: '#C93A63',
  softRose: '#F7A8C0',
  chipBackground: '#FFE3EA',
  chipText: '#B02A55',
  gold: '#D4A437',
  text: '#2B1B1B',
  textMuted: '#7A6A6A',
} as const

export type ColorToken = keyof typeof colors
