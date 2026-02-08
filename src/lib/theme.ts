// Theme configuration for CaseKeeper Pro
export type Theme = 'light' | 'dark'

export interface ThemeColors {
  background: string
  surface: string
  surfaceHover: string
  text: string
  textMuted: string
  textHighlight: string
  border: string
  borderLight: string
  primary: string
  primaryHover: string
  primaryLight: string
  secondary: string
  accent: string
  danger: string
  dangerHover: string
  warning: string
  success: string
  info: string
}

export const lightColors: ThemeColors = {
  background: '#f1f5f9',
  surface: '#ffffff',
  surfaceHover: '#f8fafc',
  text: '#1e293b',
  textMuted: '#64748b',
  textHighlight: '#0ea5e9',
  border: '#e2e8f0',
  borderLight: '#f1f5f9',
  primary: '#0ea5e9',
  primaryHover: '#0284c7',
  primaryLight: '#e0f2fe',
  secondary: '#6366f1',
  accent: '#8b5cf6',
  danger: '#ef4444',
  dangerHover: '#dc2626',
  warning: '#f59e0b',
  success: '#22c55e',
  info: '#06b6d4',
}

export const darkColors: ThemeColors = {
  background: '#0f172a',
  surface: '#1e293b',
  surfaceHover: '#334155',
  text: '#f1f5f9',
  textMuted: '#94a3b8',
  textHighlight: '#38bdf8',
  border: '#334155',
  borderLight: '#1e293b',
  primary: '#38bdf8',
  primaryHover: '#0ea5e9',
  primaryLight: '#1e293b',
  secondary: '#818cf8',
  accent: '#a78bfa',
  danger: '#f87171',
  dangerHover: '#ef4444',
  warning: '#fbbf24',
  success: '#4ade80',
  info: '#22d3ee',
}

export const getThemeColors = (theme: Theme): ThemeColors => 
  theme === 'dark' ? darkColors : lightColors

// CSS variables helper
export const createCssVariables = (colors: ThemeColors): string => `
  --color-background: ${colors.background};
  --color-surface: ${colors.surface};
  --color-surface-hover: ${colors.surfaceHover};
  --color-text: ${colors.text};
  --color-text-muted: ${colors.textMuted};
  --color-text-highlight: ${colors.textHighlight};
  --color-border: ${colors.border};
  --color-border-light: ${colors.borderLight};
  --color-primary: ${colors.primary};
  --color-primary-hover: ${colors.primaryHover};
  --color-primary-light: ${colors.primaryLight};
  --color-secondary: ${colors.secondary};
  --color-accent: ${colors.accent};
  --color-danger: ${colors.danger};
  --color-danger-hover: ${colors.dangerHover};
  --color-warning: ${colors.warning};
  --color-success: ${colors.success};
  --color-info: ${colors.info};
`
