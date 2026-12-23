/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#030712',
          900: '#060d1f',
          850: '#0a142c',
          800: '#0f1c3a',
          700: '#172a52',
        },
        cyan: {
          neon: '#00e5ff',
          electric: '#22d3ee',
        },
        electric: {
          blue: '#3b82f6',
          indigo: '#6366f1',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 28px rgba(0, 229, 255, 0.16)',
        'glow-strong': '0 0 36px rgba(0, 229, 255, 0.28)',
        'glow-blue': '0 0 28px rgba(59, 130, 246, 0.22)',
      },
      animation: {
        'pulse-slow': 'pulse 3.2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 6s ease-in-out infinite',
        'fade-in-up': 'fadeInUp 0.45s ease-out both',
        dash: 'dash 2.2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeInUp: {
          '0%': { opacity: 0, transform: 'translateY(14px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        dash: {
          to: { strokeDashoffset: '-24' },
        },
      },
    },
  },
  plugins: [],
};
