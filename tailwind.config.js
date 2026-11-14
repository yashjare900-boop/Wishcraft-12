/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./design-system.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./ui/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: 'var(--surface, #FAFAFB)',
          dim: 'var(--surface-dim, #DAD9E3)',
          bright: 'var(--surface-bright, #FBF8FF)',
          container: {
            lowest: 'var(--surface-container-lowest, #FFFFFF)',
            low: 'var(--surface-container-low, #F4F2FD)',
            DEFAULT: 'var(--surface-container, #EEEDF7)',
            high: 'var(--surface-container-high, #E9E7F2)',
            highest: 'var(--surface-container-highest, #E3E1EC)',
          }
        },
        'on-surface': {
          DEFAULT: 'var(--on-surface, #1A1B22)',
          variant: 'var(--on-surface-variant, #414754)'
        },
        'inverse-surface': {
          DEFAULT: 'var(--inverse-surface, #2F3038)',
          'on': 'var(--inverse-on-surface, #F1EFFA)'
        },
        outline: {
          DEFAULT: 'var(--outline, #727786)',
          variant: 'var(--outline-variant, #C1C6D7)'
        },
        primary: {
          DEFAULT: 'var(--primary, #0058BE)',
          container: 'var(--primary-container, #0070ED)',
          'on': 'var(--on-primary, #FFFFFF)',
          fixed: 'var(--primary-fixed, #D8E2FF)',
          'fixed-dim': 'var(--primary-fixed-dim, #ADC6FF)',
        },
        secondary: {
          DEFAULT: 'var(--secondary, #5E39E0)',
          container: 'var(--secondary-container, #7757FA)',
          'on': 'var(--on-secondary, #FFFFFF)',
          fixed: 'var(--secondary-fixed, #E6DEFF)',
          'fixed-dim': 'var(--secondary-fixed-dim, #CABEFF)',
        },
        tertiary: {
          DEFAULT: 'var(--tertiary, #983B61)',
          container: 'var(--tertiary-container, #B6537A)',
          'on': 'var(--on-tertiary, #FFFFFF)',
          fixed: 'var(--tertiary-fixed, #FFD9E3)',
          'fixed-dim': 'var(--tertiary-fixed-dim, #FFB0CA)',
        },
        error: {
          DEFAULT: 'var(--error, #BA1A1A)',
          container: 'var(--error-container, #FFDAD6)'
        },
        obsidian: {
          DEFAULT: 'var(--obsidian-surface, #0B0B12)',
          card: 'var(--obsidian-surface, #0B0B12)',
        }
      },
      fontFamily: {
        geist: ['Geist', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        jakarta: ['Plus Jakarta Sans', 'sans-serif'],
        playfair: ['Playfair Display', 'serif'],
        caveat: ['Caveat', 'cursive'],
        pacifico: ['Pacifico', 'cursive'],
      },
      borderRadius: {
        'sm': '0.25rem', // 4px
        'DEFAULT': '0.5rem', // 8px
        'md': '0.75rem', // 12px
        'lg': '1rem', // 16px
        'xl': '1.5rem', // 24px
        '2xl': '1.75rem', // 28px
        '3xl': '2rem', // 32px
        'full': '9999px',
      },
      spacing: {
        'space-xs': '0.25rem', // 4px
        'space-sm': '0.5rem',  // 8px
        'space-md': '1rem',    // 16px
        'space-lg': '1.5rem',  // 24px
        'space-xl': '2.5rem',  // 40px
      },
      boxShadow: {
        'level-0': 'none',
        'level-1': '0 4px 20px -2px rgba(13, 14, 21, 0.03)',
        'level-2': '0 8px 24px -4px rgba(13, 14, 21, 0.04)',
        'level-3': '0 12px 32px -6px rgba(13, 14, 21, 0.06)',
        'level-4': '0 24px 48px -12px rgba(13, 14, 21, 0.08), 0 1px 2px rgba(13, 14, 21, 0.04)',
        'obsidian-glow': '0 0 40px -10px rgba(124, 92, 255, 0.15)',
        'cta-glow': '0 8px 24px rgba(94, 57, 224, 0.35)',
      },
      backgroundImage: {
        'editorial-gradient': 'linear-gradient(135deg, #7C5CFF 0%, #FF8FB8 100%)',
        'obsidian-rim': 'linear-gradient(135deg, rgba(255, 255, 255, 0.18) 0%, rgba(255, 255, 255, 0.02) 100%)',
      }
    },
  },
  plugins: [],
}
