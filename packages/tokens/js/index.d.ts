/** CodePom design tokens as JS constants. */
export declare const colors: {
  navy: { 950: string; 900: string; 800: string; 700: string };
  amber: { 400: string; 500: string; 600: string };
  cyan: { 400: string; 500: string };
  ivory: { 50: string; 100: string };
  success: string;
  warning: string;
  error: string;
};
export declare const semantic: {
  background: string;
  foreground: string;
  card: string;
  primary: string;
  secondary: string;
  accent: string;
  border: string;
  textPrimary: string;
  textSecondary: string;
  textTertiary: string;
  textOnPrimary: string;
};
export declare const code: {
  bg: string;
  border: string;
  fg: string;
  fgStrong: string;
  muted: string;
  chrome: string;
};
export declare const spacing: Record<0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16 | 20 | 24, string>;
export declare const radius: Record<'sm' | 'md' | 'lg' | 'xl' | 'full', string>;
export declare const shadow: Record<0 | 1 | 2 | 3 | 4 | 5, string>;
export declare const duration: Record<'instant' | 'fast' | 'normal' | 'slow' | 'enter' | 'exit', string>;
export declare const easing: Record<'out' | 'in' | 'inOut' | 'spring', string>;
export declare const font: Record<'sans' | 'mono', string>;
declare const tokens: {
  colors: typeof colors;
  semantic: typeof semantic;
  code: typeof code;
  spacing: typeof spacing;
  radius: typeof radius;
  shadow: typeof shadow;
  duration: typeof duration;
  easing: typeof easing;
  font: typeof font;
};
export default tokens;
