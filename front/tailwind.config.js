/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}', './src/index.html'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2563EB',     // azul royal corporativo
          light: '#60A5FA',       // azul claro
          dark: '#1E40AF',        // azul royal escuro
          gradientStart: '#1E3A5F',
          gradientMid: '#2563EB',
          gradientEnd: '#60A5FA',
        },
        secondary: {
          DEFAULT: '#1E40AF',     // azul médio
          light: '#3B82F6',       // azul médio claro
          dark: '#1E3A8A',        // azul médio escuro
        },
        accent: {
          DEFAULT: '#60A5FA',     // azul claro
          light: '#93C5FD',       // azul pastel
          dark: '#3B82F6',        // azul vibrante
        },
        // Cores semânticas
        success: {
          DEFAULT: '#10B981',     // verde corporativo
          light: '#34D399',       // verde claro
          dark: '#059669',        // verde escuro
        },
        warning: {
          DEFAULT: '#F59E0B',     // dourado/âmbar
          light: '#FBBF24',       // dourado claro
          dark: '#D97706',        // dourado escuro
        },
        danger: {
          DEFAULT: '#EF4444',     // vermelho corporativo
          light: '#F87171',       // vermelho claro
          dark: '#DC2626',        // vermelho escuro
        },
        info: {
          DEFAULT: '#0EA5E9',     // ciano informativo
          light: '#38BDF8',       // ciano claro
          dark: '#0284C7',        // ciano escuro
        },
        warm: {
          50: '#FFFAF6',         // fundo suave
          100: '#FFF8F3',        // destaque leve
          200: '#FFEFE3',        // borda suave
          300: '#FFD8C8',        // bg alternativo
          600: '#FF8A65',        // cor principal
          700: '#FF6A4A',        // tom forte
          800: '#BF360C',        // tom profundo
          900: '#3E2723',        // tom mais escuro
        },
        neutral: {
          light: '#F8FAFC',       // cinza bem claro
          DEFAULT: '#64748B',     // cinza médio
          dark: '#1E293B',        // cinza escuro
        },
        navy: {
          50: '#F8FAFC',          // background principal (branco azulado)
          100: '#F1F5F9',         // background alternativo
          200: '#E2E8F0',         // destaque suave
          300: '#CBD5E1',         // borda suave
          400: '#94A3B8',         // hover suave
          500: '#64748B',         // cinza médio
          600: '#475569',         // cinza escuro
          700: '#334155',         // cinza muito escuro
          800: '#1E293B',         // azul marinho escuro
          900: '#0F172A',         // azul marinho profundo
          950: '#0A1628',         // azul marinho mais escuro
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'primary-gradient': 'linear-gradient(135deg, #1E3A5F 0%, #2563EB 50%, #60A5FA 100%)',
        'navy-gradient': 'linear-gradient(to bottom right, #0A1628, #1E3A5F)',
        'glow-gradient': 'radial-gradient(circle at center, #60A5FA 0%, transparent 70%)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      backdropBlur: {
        xs: '2px',
      },
      blur: {
        xs: '2px',
      },
      boxShadow: {
        'navy': '0 4px 14px 0 rgba(37, 99, 235, 0.15)',
        'navy-lg': '0 10px 40px 0 rgba(37, 99, 235, 0.25)',
        'glow': '0 0 20px rgba(96, 165, 250, 0.4)',
        'soft': '0 2px 8px 0 rgba(15, 23, 42, 0.08)',
      },
      keyframes: {
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        },
        'scale-in': {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      animation: {
        gradient: 'gradient 8s ease infinite',
        'fade-in': 'fade-in 0.5s ease-out',
        'slide-up': 'slide-up 0.4s ease-out',
        'scale-in': 'scale-in 0.3s ease-out',
      },
      transitionDuration: {
        '400': '400ms',
      },
    },
  },

  plugins: [],
  darkMode: 'class',
};
