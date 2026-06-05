// === COLORS ===

export const colors = {
  brand: {
    green: '#27AE60',
    greenHover: '#219150',
    greenLight: '#2ECC71',
    greenBright: '#00B36E',
    teal: '#103739',
    blueLight: '#74D3F7',
  },

  glass: {
    light: 'rgba(255, 255, 255, 0.08)',
    medium: 'rgba(255, 255, 255, 0.1)',
    border: 'rgba(255, 255, 255, 0.2)',
  },

  text: {
    primary: '#1E1E1E',
    secondary: '#575353',
    body: '#333333',
    label: '#44506A',
    muted: '#64748B',
    disabled: '#9CA3AF',
    inverse: '#FFFFFF',
    placeholder: '#6B6B6B',
    heading: '#0F172A',
  },

  gray: {
    50: '#FAFAFA',
    100: '#F6F6F6',
    200: '#F4F6F8',
    300: '#EAEAEA',
    400: '#E5E7E8',
    500: '#9CA3AF',
    600: '#828282',
    700: '#64748B',
    800: '#475569',
    900: '#222121',
  },

  surface: {
    page: '#FAFAFA',
    light: '#F4F6F8',
    input: '#F8F9FA',
    hover: '#F6F6F6',
    card: '#FFFFFF',
    muted: '#E8ECEF',
    field: '#F6F9FC',
  },

  border: {
    default: '#E5E7E8',
    light: '#EEEEEE',
    card: '#DFEAF2',
    dark: '#E4E7EC',
  },

  status: {
    success: '#27AE60',
    successLight: '#EBFFF1',
    successBg: '#E6FFF1',
    error: '#EF4444',
    errorLight: '#FEF2F2',
    errorDark: '#FF0000',
    warning: '#F59E0B',
    warningLight: '#FEF3C7',
    warningDark: '#B45309',
    info: '#0EA5E9',
    infoLight: '#E0F2FE',
    infoDark: '#0369A1',
    infoHover: '#F0F9FF',
  },

  placeholder: '#94A3B8',

  overlay: 'rgba(0, 0, 0, 0.5)',

  'abigel-teal': '#103739',
  'abigel-green': '#2ECC71',
  'abigel-bg': '#f8fafc',
}

// === TYPOGRAPHY ===

export const fontSize = {
  '3xs': ['9px', { lineHeight: '1.2' }],
  '2xs': ['10px', { lineHeight: '1.5' }],
  xs: ['12px', { lineHeight: '1.5' }],
  sm: ['14px', { lineHeight: '1.5' }],
  base: ['16px', { lineHeight: '1.5' }],
  lg: ['18px', { lineHeight: '1.4' }],
  feature: ['19px', { lineHeight: '1.3' }],
  xl: ['20px', { lineHeight: '1.4' }],
  plan: ['21px', { lineHeight: '1.3' }],
  total: ['25px', { lineHeight: '1.2' }],
  '2xl': ['24px', { lineHeight: '1.3' }],
  '3xl': ['26px', { lineHeight: '1.3' }],
  '4xl': ['30px', { lineHeight: '1.3' }],
  'price-display': ['38px', { lineHeight: '1.1' }],
} as const

// === BORDER RADIUS ===

export const borderRadius = {
  none: '0px',
  xs: '2px',
  sm: '4px',
  base: '8px',
  md: '12px',
  lg: '16px',
  xl: '20px',
  '2xl': '24px',
  full: '9999px',
} as const

// === SHADOWS ===

export const boxShadow = {
  card: '0px 4px 44px -2px rgba(114, 107, 255, 0.05)',
  subtle: '0 4px 20px rgba(0, 0, 0, 0.05)',
  medium: '0px 4px 34px 0px rgba(0, 0, 0, 0.09)',
  elevated: '0 4px 15px rgba(0, 0, 0, 0.1)',
  dropdown: '0 4px 12px rgba(0, 0, 0, 0.15)',
} as const

// === SPACING ===

export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '24px',
  '2xl': '32px',
  '3xl': '48px',
  '4xl': '64px',
} as const

// === Z-INDEX ===

export const zIndex = {
  content: '1',
  dropdown: '50',
  sticky: '80',
  sidebar: '100',
  modal: '200',
  modalOverlay: '300',
} as const

// === BREAKPOINTS ===

export const breakpoints = {
  mobile: 640,
  tablet: 768,
  desktop: 1024,
  'desktop-large': 1280,
} as const

// === FONT FAMILY ===

export const fontFamily = {
  matter: ['Matter', 'sans-serif'],
  funnel: ['Funnel Sans', 'sans-serif'],
} as const
