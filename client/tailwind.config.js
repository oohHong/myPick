export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary:        '#3182F6',
        'primary-light':'#EBF3FE',
        bg:             '#F7F4EF',
        surface:        '#FFFFFF',
      },
      boxShadow: {
        card: '0 1px 4px 0 rgba(0,0,0,0.08)',
        nav:  '0 -1px 0 0 #E5E8EB',
      },
      fontFamily: {
        sans: ['Pretendard', 'Apple SD Gothic Neo', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
