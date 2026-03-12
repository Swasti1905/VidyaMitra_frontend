/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0f172a',
        shell: '#f7f3eb',
        accent: '#ef4444',
        ember: '#fb7185',
        mint: '#34d399',
        gold: '#f59e0b',
      },
      boxShadow: {
        panel: '0 24px 80px rgba(15, 23, 42, 0.18)',
      },
      backgroundImage: {
        halo: 'radial-gradient(circle at top, rgba(244, 114, 182, 0.18), transparent 34%), radial-gradient(circle at right, rgba(52, 211, 153, 0.16), transparent 28%)',
      },
    },
  },
  plugins: [],
};
