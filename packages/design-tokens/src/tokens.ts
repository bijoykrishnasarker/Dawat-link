export const tokens = {
  colors: {
    canvas: '#FAF8F3',
    surface: '#FFFFFF',
    surfaceElevated: '#FFFDF9',
    ink: '#18221E',           // 15.8:1 on #FFFFFF (AAA)
    muted: '#55635D',         // 6.1:1 on #FFFFFF (AA+)

    brand: '#0F5C44',         // 8.1:1 on #FFFFFF (AAA)
    brandHover: '#0A4231',
    brandSoft: '#E6F2EE',

    // Split gold tokens to guarantee WCAG 2.2 AA compliance
    goldAccent: '#C59B27',    // Decorative borders, dividers, icons ONLY (never body text)
    goldText: '#8A6200',      // 5.3:1 on #FFFFFF (AA safe for readable labels/badges)
    goldSoft: '#FBF4E2',

    maroon: '#7A1C33',        // 9.4:1 on #FFFFFF (AAA)
    maroonSoft: '#FAEBF0',

    border: '#E2DFD7',
    controlBorder: '#7C8B84',
    success: '#137333',       // 5.9:1 on #FFFFFF (AA)
    warning: '#9A5200',       // 5.4:1 on #FFFFFF (AA)
    danger: '#B42318',        // 6.4:1 on #FFFFFF (AA)
    dangerSoft: '#FFF0EE',
    focus: '#0F5C44',
  },
  spacing: { 1: 4, 2: 8, 3: 12, 4: 16, 6: 24, 8: 32 },
  radii: { control: 12, card: 18, pill: 999 },
  touchTargetMin: 44,
  shadows: {
    card: {
      shadowColor: '#18221E',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.06,
      shadowRadius: 16,
      elevation: 3, // Android elevation
    },
  },
  typographyMobilePx: {
    xs: 13,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 22,
    h2: 26,
    h1: 32,
  },
} as const;

export type DesignTokens = typeof tokens;
