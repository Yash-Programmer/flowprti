import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // v5 landing palette — grey · green · teal · forest
        mist: {
          DEFAULT: '#EEEEEE',
          50: '#FAFAFA',
          100: '#EEEEEE',
          200: '#DDDDDD',
          300: '#9CA3A0',
          400: '#6B7572',
          500: '#3B4543',
          600: '#1A2825',
          900: '#0A1413',
        },
        mint: {
          DEFAULT: '#6FCF97',
          50: '#E8F7EE',
          100: '#C8EDD5',
          300: '#9DDDB6',
          500: '#6FCF97',
          700: '#4FB87A',
        },
        jade: {
          DEFAULT: '#2FA084',
          50: '#E0F1EB',
          100: '#B5DECF',
          300: '#76C1A8',
          500: '#2FA084',
          700: '#258868',
        },
        forest: {
          DEFAULT: '#1F6F5F',
          50: '#D8E7E2',
          100: '#A6C7BC',
          300: '#5F9A8A',
          500: '#1F6F5F',
          700: '#155A4D',
          900: '#0A3F35',
        },
        // legacy v4 palette kept for any references
        void: '#000000',
        umbra: {
          DEFAULT: '#1F150C',
          50: '#2A1F14',
          100: '#1F150C',
          200: '#180F08',
          300: '#100904',
        },
        cocoa: {
          DEFAULT: '#412D15',
          50: '#5A4424',
          100: '#412D15',
          200: '#322110',
          300: '#241808',
        },
        bone: {
          DEFAULT: '#E1DCC9',
          50: '#F5F2E8',
          100: '#E1DCC9',
          200: '#C9C2A7',
          300: '#A89E7C',
          400: '#857A5A',
        },
        // legacy tokens preserved for app pages
        cream: {
          50: '#FAF2E8',
          100: '#F1E2D1',
          200: '#E9D5BD',
        },
        parchment: '#FBF6EE',
        sand: {
          100: '#EFE2D2',
          200: '#E2CDB4',
          300: '#DCC3AA',
          400: '#C7A98A',
          500: '#B08C68',
        },
        berry: {
          50: '#FBEEF3',
          100: '#F4D2DF',
          200: '#E9A5BF',
          400: '#B83468',
          600: '#810B38',
          700: '#6B0A2F',
          900: '#3F0620',
        },
        oxblood: {
          700: '#6B2222',
          800: '#541A1A',
          900: '#3D1212',
          950: '#2A0C0C',
        },
        ink: {
          300: '#9C8B7A',
          500: '#6B5848',
          700: '#3A2E26',
          900: '#1A1410',
        },
        success: {
          100: '#DCE5DA',
          600: '#4F6F4E',
        },
        warn: {
          100: '#F5DFC4',
          600: '#B5651D',
        },
        error: {
          100: '#F3D4E0',
          600: '#9A1750',
        },
      },
      fontFamily: {
        display: ['"Fraunces Variable"', 'Fraunces', 'Georgia', 'serif'],
        sans: ['"Inter Tight Variable"', '"Inter Tight"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'display-2xl': ['5rem', { lineHeight: '1.04', letterSpacing: '-0.02em' }],
        'display-xl': ['3.75rem', { lineHeight: '1.06', letterSpacing: '-0.02em' }],
        'display-lg': ['3rem', { lineHeight: '1.10' }],
        'micro': ['0.6875rem', { lineHeight: '1.4', letterSpacing: '0.08em' }],
      },
      boxShadow: {
        sm: '0 1px 2px 0 rgba(84, 26, 26, 0.06)',
        md: '0 4px 12px -2px rgba(84, 26, 26, 0.10), 0 2px 4px -2px rgba(84, 26, 26, 0.06)',
        lg: '0 12px 32px -8px rgba(84, 26, 26, 0.16), 0 4px 8px -4px rgba(84, 26, 26, 0.08)',
        xl: '0 24px 64px -12px rgba(84, 26, 26, 0.22), 0 8px 16px -8px rgba(84, 26, 26, 0.10)',
        'inset-soft': 'inset 0 1px 0 0 rgba(250, 242, 232, 0.6)',
        'ring-berry': '0 0 0 4px rgba(129, 11, 56, 0.12)',
        'ring-jade': '0 0 0 4px rgba(47, 160, 132, 0.18)',
      },
      borderRadius: {
        xs: '2px',
        sm: '6px',
        md: '10px',
        lg: '16px',
        xl: '24px',
      },
      transitionTimingFunction: {
        standard: 'cubic-bezier(0.32, 0.72, 0, 1)',
        emphasized: 'cubic-bezier(0.16, 1, 0.3, 1)',
        enter: 'cubic-bezier(0, 0.6, 0.4, 1)',
        exit: 'cubic-bezier(0.6, 0, 1, 0.4)',
      },
      transitionDuration: {
        instant: '80ms',
        fast: '180ms',
        base: '260ms',
        slow: '420ms',
        slower: '720ms',
        cinematic: '1200ms',
      },
      maxWidth: {
        'container-tight': '640px',
        'container-prose': '760px',
        'container-default': '1200px',
        'container-app': '1440px',
        'container-wide': '1680px',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.8)', opacity: '0.8' },
          '100%': { transform: 'scale(2.4)', opacity: '0' },
        },
        caretBlink: {
          '0%, 50%': { opacity: '1' },
          '51%, 100%': { opacity: '0' },
        },
      },
      animation: {
        shimmer: 'shimmer 1.4s linear infinite',
        'pulse-ring': 'pulseRing 1.6s ease-out infinite',
        'caret-blink': 'caretBlink 1.06s steps(1) infinite',
      },
    },
  },
  plugins: [],
}

export default config
