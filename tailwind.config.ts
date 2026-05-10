import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        accent:  '#5580E9',
        violet:  '#885FD5',
        sidebar: '#1C1A3A',
        teal:    '#0D9488',
        gold:    '#D97706',
        rose:    '#E11D48',
      },
      fontFamily: {
        sans: ['"Instrument Sans"', '"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
        accent: '0 2px 8px rgba(85,128,233,0.30)',
      },
    },
  },
  plugins: [],
};

export default config;
