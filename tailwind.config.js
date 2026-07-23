export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'SF Pro Display', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      colors: {
        brand: {
          bg: '#F8FAFC',
          primary: '#1E3A8A',
          primaryHover: '#152a65',
          accent: '#2563EB',
          accentHover: '#1d4ed8',
          success: '#10B981',
          warning: '#F59E0B',
          danger: '#EF4444',
          textPrimary: '#111827',
          textSecondary: '#6B7280',
          border: '#E5E7EB',
        },
      },
      boxShadow: {
        'card': '0 1px 3px 0 rgba(15, 23, 42, 0.03), 0 4px 16px -2px rgba(15, 23, 42, 0.05)',
        'card-hover': '0 4px 6px -1px rgba(15, 23, 42, 0.04), 0 12px 24px -4px rgba(15, 23, 42, 0.08)',
        'hero': '0 12px 32px -8px rgba(30, 58, 138, 0.25), 0 4px 12px -2px rgba(15, 23, 42, 0.1)',
      },
      borderRadius: {
        '2xl': '18px',
        '3xl': '24px',
      },
    },
  },
  plugins: [],
}

