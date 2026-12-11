/** @type {import('tailwindcss').Config} */
const preset = {
  theme: {
    extend: {
      // Semantic colors read the live CSS variables (with the default value as fallback), so a
      // theme or a [data-pom-theme] override flows through to `bg-card`, `text-fg-tertiary`, …
      // The brand scales (navy/amber/cyan/ivory) stay literal: they are the palette, not roles.
      colors: {
        navy:  { 950: '#08192E', 900: '#0B132B', 800: '#1C2541', 700: '#3A506B' },
        amber: { 400: '#FBB040', 500: '#F59E0B', 600: '#EA580C' },
        cyan:  { 400: '#00DFFF', 500: '#38BDF8' },
        ivory: { 50: '#FDFCF0', 100: '#F8FAFC' },
        success: 'var(--pom-success, #4ADE80)',
        warning: 'var(--pom-warning, #FB923C)',
        error:   'var(--pom-error, #F87171)',
        foreground: 'var(--pom-foreground, #F8FAFC)',
        background: 'var(--pom-background, #0B132B)',
        muted:      'var(--pom-text-secondary, #94A3B8)',
        border: {
          DEFAULT: 'var(--pom-border, #1C2541)',
          strong:  'var(--pom-border-strong, #52698A)',
        },
        card:      'var(--pom-card, #08192E)',
        secondary: 'var(--pom-secondary, #1C2541)',
        surface: {
          DEFAULT: 'var(--pom-card, #08192E)',
          hover:   'var(--pom-surface-hover, #1C2541)',
        },
        primary: {
          DEFAULT: 'var(--pom-primary, #FBB040)',
          hover:   'var(--pom-primary-hover, #F59E0B)',
          tint:    'var(--pom-primary-tint, rgba(251,176,64,0.12))',
        },
        accent: {
          DEFAULT: 'var(--pom-accent, #00DFFF)',
          tint:    'var(--pom-accent-tint, rgba(0,223,255,0.12))',
        },
        // Text scale — `text-fg`, `text-fg-secondary`, `text-fg-tertiary` (= --pom-text-*).
        fg: {
          DEFAULT:   'var(--pom-text-primary, #F8FAFC)',
          secondary: 'var(--pom-text-secondary, #94A3B8)',
          tertiary:  'var(--pom-text-tertiary, #7D8FA6)',
          'on-primary': 'var(--pom-text-on-primary, #0B132B)',
        },
        code: {
          bg:       'var(--pom-code-bg, #0D0C0A)',
          border:   'var(--pom-code-border, #1C1A16)',
          fg:       'var(--pom-code-fg, #CFC9BC)',
          strong:   'var(--pom-code-fg-strong, #ECE8DC)',
          muted:    'var(--pom-code-muted, #8A877E)',
          chrome:   'var(--pom-code-chrome, #4A4C52)',
        },
      },
      maxWidth: {
        container: 'var(--pom-container-max, 1320px)',
        narrow:    'var(--pom-container-narrow, 780px)',
      },
      zIndex: {
        sticky:  'var(--pom-z-sticky, 50)',
        overlay: 'var(--pom-z-overlay, 200)',
        drawer:  'var(--pom-z-drawer, 100)',
        modal:   'var(--pom-z-modal, 1000)',
        toast:   'var(--pom-z-toast, 9999)',
      },
      // Type roles — same values as --pom-type-* in tokens.css (see Heading / Text / Label).
      fontSize: {
        page:    ['var(--pom-type-page-size, clamp(36px, 4.5vw, 64px))', { lineHeight: 'var(--pom-type-page-leading, 1.02)', letterSpacing: 'var(--pom-type-page-tracking, -0.03em)', fontWeight: '500' }],
        title:   ['var(--pom-type-title-size, 20px)', { lineHeight: 'var(--pom-type-title-leading, 1.3)', letterSpacing: 'var(--pom-type-title-tracking, -0.02em)', fontWeight: '600' }],
        item:    ['var(--pom-type-item-size, 15px)', { lineHeight: 'var(--pom-type-item-leading, 1.5)', fontWeight: '500' }],
        stat:    ['var(--pom-type-stat-size, 28px)', { lineHeight: 'var(--pom-type-stat-leading, 1)', letterSpacing: 'var(--pom-type-stat-tracking, -0.025em)', fontWeight: '600' }],
        lead:    ['var(--pom-type-lead-size, 19px)', { lineHeight: 'var(--pom-type-lead-leading, 1.5)' }],
        body:    ['var(--pom-type-body-size, 15px)', { lineHeight: 'var(--pom-type-body-leading, 1.6)' }],
        small:   ['var(--pom-type-small-size, 11.5px)', { lineHeight: 'var(--pom-type-small-leading, 1.4)' }],
        label:   ['var(--pom-type-label-size, 11px)', { lineHeight: 'var(--pom-type-label-leading, 1.5)', letterSpacing: 'var(--pom-type-label-tracking, 0.06em)', fontWeight: '500' }],
        caption: ['var(--pom-type-caption-size, 10.5px)', { lineHeight: 'var(--pom-type-caption-leading, 1.5)' }],
        mono:    ['var(--pom-type-mono-size, 12px)', { lineHeight: 'var(--pom-type-mono-leading, 1.55)' }],
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', '"Courier New"', 'monospace'],
      },
      // Radii and shadows read the CSS variables so themes (e.g. blueprint)
      // flow through to Tailwind utilities like `rounded-md` and `shadow-pom-3`.
      borderRadius: {
        sm: 'var(--pom-radius-sm, 6px)', md: 'var(--pom-radius-md, 8px)',
        lg: 'var(--pom-radius-lg, 12px)', xl: 'var(--pom-radius-xl, 14px)',
        // `rounded-full` stays Tailwind's 9999px: it means "circle/pill", which themes must not square off.
      },
      boxShadow: {
        'pom-1': 'var(--pom-shadow-1, 0 1px 2px 0 rgba(5,10,24,0.4))',
        'pom-2': 'var(--pom-shadow-2, 0 2px 8px 0 rgba(5,10,24,0.5), 0 1px 2px 0 rgba(5,10,24,0.3))',
        'pom-3': 'var(--pom-shadow-3, 0 4px 16px 0 rgba(5,10,24,0.6), 0 2px 4px 0 rgba(5,10,24,0.3))',
        'pom-4': 'var(--pom-shadow-4, 0 8px 32px 0 rgba(5,10,24,0.7), 0 4px 8px 0 rgba(5,10,24,0.4))',
        'pom-5': 'var(--pom-shadow-5, 0 16px 48px 0 rgba(5,10,24,0.8), 0 8px 16px 0 rgba(5,10,24,0.5))',
      },
      spacing: {
        1: '4px', 2: '8px', 3: '12px', 4: '16px', 5: '20px',
        6: '24px', 8: '32px', 10: '40px', 12: '48px',
        16: '64px', 20: '80px', 24: '96px',
      },
      transitionDuration: {
        instant: '0ms', fast: '100ms', normal: '200ms',
        slow: '350ms', enter: '250ms', exit: '150ms',
      },
    },
  },
};

export default preset;
