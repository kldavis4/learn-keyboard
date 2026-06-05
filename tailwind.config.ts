import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        teal: '#0F6E56',
        purple: '#3C3489',
        amber: '#633806',
        coral: '#712B13',
        ink: '#2C2C2A',
        body: '#5F5E5A',
        muted: '#888780',
        sand: '#F1EFE8',
      },
    },
  },
  plugins: [],
}

export default config
