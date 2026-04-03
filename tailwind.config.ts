import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        app: {
          bg: '#081219',
          surface: '#11232F',
          surfaceSoft: '#0E1E29',
          border: 'rgba(255,255,255,0.08)',
          text: '#F6F7F9',
          muted: 'rgba(255,255,255,0.45)',
          placeholder: 'rgba(255,255,255,0.24)',
          accent: '#62CDCB',
          accent2: '#4599F4',
          warning: '#F6C36B',
        },
      },
      boxShadow: {
        glow: '0 0 22px rgba(94, 208, 244, 0.36)',
        soft: '0 16px 42px rgba(0, 0, 0, 0.28)',
      },
      backgroundImage: {
        'app-gradient':
          'radial-gradient(circle at 18% 0%, rgba(81,191,197,0.42), transparent 42%), radial-gradient(circle at 90% 10%, rgba(61,149,240,0.36), transparent 34%), linear-gradient(180deg, #08202B 0%, #07161F 42%, #071219 100%)',
        'button-gradient':
          'linear-gradient(90deg, rgba(98,205,203,0.95) 0%, rgba(69,153,244,0.95) 100%)',
      },
      borderRadius: {
        card: '14px',
        field: '9px',
      },
      fontSize: {
        xxs: ['10px', '14px'],
      },
      maxWidth: {
        handset: '390px',
      },
    },
  },
  plugins: [],
};

export default config;
