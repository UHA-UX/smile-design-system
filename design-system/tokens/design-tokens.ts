/**
 * Design Tokens
 * 
 * Core design tokens extracted from the SMILE DS product UI.
 * These values should be used consistently across all components.
 */

// ============================================================================
// Colors
// ============================================================================

export const colors = {
  brand: {
    stanfordCardinal: '#8C1515',
    stanfordTan: '#D2C295',
    stanfordPine: '#2E2D29',
    stanfordWhite: '#FFFFFF',
  },
  accent: {
    blue50: 'rgb(239, 246, 255)',
    blue600: 'rgb(37, 99, 235)',
    blue700: 'rgb(29, 78, 216)',
    green50: 'rgb(240, 253, 244)',
    green100: 'rgb(220, 252, 231)',
    green600: 'rgb(22, 163, 74)',
    green700: 'rgb(21, 128, 61)',
    green800: 'rgb(22, 101, 52)',
    yellow100: 'rgb(254, 249, 195)',
    yellow500: 'rgb(234, 179, 8)',
    yellow800: 'rgb(133, 77, 14)',
    red600: 'rgb(220, 38, 38)',
    purple600: 'rgb(147, 51, 234)',
  },
  gray: {
    gray50: 'rgb(249, 250, 251)',
    gray100: 'rgb(243, 244, 246)',
    gray200: 'rgb(229, 231, 235)',
    gray300: 'rgb(209, 213, 219)',
    gray400: 'rgb(156, 163, 175)',
    gray500: 'rgb(107, 114, 128)',
    gray600: 'rgb(75, 85, 99)',
    gray700: 'rgb(55, 65, 81)',
    gray800: 'rgb(31, 41, 55)',
  },
} as const;

// ============================================================================
// Spacing
// ============================================================================

export const spacing = {
  scale: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    '2xl': 32,
  },
  aliases: {
    padding: {
      px2: 'sm',
      px3: 'md',
      px4: 'lg',
      px6: 'xl',
      px8: '2xl',
      py1: 'xs',
      py2: 'sm',
      py3: 'md',
      py4: 'lg',
      py8: '2xl',
    },
    gap: {
      gap2: 'sm',
      gap3: 'md',
      gap4: 'lg',
      gap6: 'xl',
    },
    spaceX: {
      spaceX2: 'sm',
      spaceX3: 'md',
      spaceX4: 'lg',
    },
    marginBottom: {
      mb2: 'sm',
      mb3: 'md',
      mb4: 'lg',
      mb6: 'xl',
      mb8: '2xl',
    },
  },
} as const;

// ============================================================================
// Radii
// ============================================================================

export const radii = {
  sm: 4,
  md: 6,
  lg: 8,
  full: 9999,
  cardTopLg: {
    topLeft: 8,
    topRight: 8,
    bottomRight: 0,
    bottomLeft: 0,
  },
} as const;

// ============================================================================
// Shadows
// ============================================================================

export const shadows = {
  sm: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  hoverLg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
} as const;

// ============================================================================
// Typography
// ============================================================================

export const typography = {
  fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  heading: {
    h1: { fontSize: 30, fontWeight: 700, lineHeight: 1.2 },
    h2: { fontSize: 24, fontWeight: 700, lineHeight: 1.3 },
    h3: { fontSize: 20, fontWeight: 600, lineHeight: 1.3 },
    h4: { fontSize: 18, fontWeight: 600, lineHeight: 1.4 },
  },
  body: {
    md: { fontSize: 16, fontWeight: 400, lineHeight: 1.5 },
    sm: { fontSize: 14, fontWeight: 400, lineHeight: 1.5 },
    xs: { fontSize: 12, fontWeight: 400, lineHeight: 1.4 },
  },
  weights: {
    medium: 500,
    semibold: 600,
    bold: 700,
  },
} as const;


