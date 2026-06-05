import { colors, fontSize, borderRadius, boxShadow, fontFamily, breakpoints } from './src/styles/tokens.ts'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    screens: {
      mobile: `${breakpoints.mobile}px`,
      tablet: `${breakpoints.tablet}px`,
      desktop: `${breakpoints.desktop}px`,
      'desktop-large': `${breakpoints['desktop-large']}px`,
    },
    extend: {
      colors: {
        // Brand
        'brand-green': colors.brand.green,
        'brand-green-hover': colors.brand.greenHover,
        'brand-green-light': colors.brand.greenLight,
        'brand-green-bright': colors.brand.greenBright,
        'brand-blue-light': colors.brand.blueLight,

        // Glass / translucency
        'glass-light': colors.glass.light,
        'glass-medium': colors.glass.medium,
        'glass-border': colors.glass.border,

        // Text
        'text-primary': colors.text.primary,
        'text-secondary': colors.text.secondary,
        'text-body': colors.text.body,
        'text-muted': colors.text.muted,
        'text-disabled': colors.text.disabled,
        'text-inverse': colors.text.inverse,
        'text-placeholder': colors.text.placeholder,
        'text-heading': colors.text.heading,
        'text-label': colors.text.label,

        // Gray scale
        gray: colors.gray,

        // Surfaces
        'surface-page': colors.surface.page,
        'surface-light': colors.surface.light,
        'surface-input': colors.surface.input,
        'surface-hover': colors.surface.hover,
        'surface-card': colors.surface.card,
        'surface-muted': colors.surface.muted,
        'surface-field': colors.surface.field,

        // Borders
        'border-default': colors.border.default,
        'border-light': colors.border.light,
        'border-card': colors.border.card,
        'border-dark': colors.border.dark,

        // Status
        'status-success': colors.status.success,
        'status-success-light': colors.status.successLight,
        'status-success-bg': colors.status.successBg,
        'status-error': colors.status.error,
        'status-error-light': colors.status.errorLight,
        'status-error-dark': colors.status.errorDark,
        'status-warning': colors.status.warning,
        'status-warning-light': colors.status.warningLight,
        'status-warning-dark': colors.status.warningDark,
        'status-info': colors.status.info,
        'status-info-light': colors.status.infoLight,
        'status-info-dark': colors.status.infoDark,
        'status-info-hover': colors.status.infoHover,

        // Placeholder
        placeholder: colors.placeholder,

        // Overlay
        overlay: colors.overlay,

        // Legacy
        'abigel-teal': colors['abigel-teal'],
        'abigel-green': colors['abigel-green'],
        'abigel-bg': colors['abigel-bg'],
      },
      fontSize,
      borderRadius: {
        ...borderRadius,
        DEFAULT: borderRadius.base,
      },
      boxShadow,
      fontFamily,
    },
  },
  plugins: [],
}
