/**
 * GlutesMaxx design tokens. Same palette as prototypes/onboarding.html.
 * Dark (plum) is the signature look; light (blush) follows the system setting.
 */

export const Colors = {
  light: {
    background: '#FFF1F3',
    surface: '#FFFFFF',
    line: '#EFC6D0',
    text: '#2B1233',
    textSecondary: '#76465F',
    blush: '#F3B8C4',
    accent: '#CF1B53',
    onAccent: '#FFFFFF',
  },
  dark: {
    background: '#2B1233',
    surface: '#3A1B43',
    line: '#5A3263',
    text: '#FFF4F1',
    textSecondary: '#DDBDC9',
    blush: '#F6C9D0',
    accent: '#FF4F7B',
    onAccent: '#2B1233',
  },
} as const;

export type Palette = { [K in keyof typeof Colors.light]: string };

/** Font family names, as registered with useFonts in src/app/_layout.tsx. */
export const Fonts = {
  display: 'Fraunces_600SemiBold',
  displayBold: 'Fraunces_700Bold',
  body: 'Figtree_400Regular',
  medium: 'Figtree_500Medium',
  semibold: 'Figtree_600SemiBold',
  bold: 'Figtree_700Bold',
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const Radius = {
  card: 18,
  pill: 999,
} as const;

/** Minimum touch target, per Apple's Human Interface Guidelines. */
export const MinTouch = 44;
