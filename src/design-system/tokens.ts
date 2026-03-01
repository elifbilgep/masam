export const tokens = {
  colors: {
    background: '#c8c9cd',
    backgroundDark: '#0a0a0f',
    wraithPurple: '#7B2D8E',
    wraithPurpleDark: '#5E1F6E',
    wraithGold: '#F5C518',
    wraithGoldLight: '#FFD84D',
    dark: '#111111',
    mid: '#6b6e75',
    lightMid: '#8e919a',
    white: '#ffffff',
    glass: 'rgba(255, 255, 255, 0.45)',
    glassBorder: 'rgba(255, 255, 255, 0.2)',
    cardBorder: 'rgba(0, 0, 0, 0.06)',
  },
  borderRadius: {
    pill: '50px',
    card: '20px',
    button: '50px',
    module: '16px',
    icon: '14px',
  },
  blur: {
    glass: '20px',
  },
  fonts: {
    body: 'var(--font-dm-sans)',
    heading: 'var(--font-instrument-serif)',
    pixel: 'var(--font-pixel)',
  },
} as const;
