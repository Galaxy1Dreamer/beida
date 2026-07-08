/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // 中性色
        'bg-extra-light': '#FAFAFC',
        'bg-white': '#FFFFFF',
        'bg-lighter': '#F5F6FA',
        'bg-click-hover': '#D7D7D9',

        // 边框/分割线
        'border-base': '#E3E3E4',
        'border-light': '#EDEDF0',

        // 文字颜色
        'text-basic': '#000311',
        'text-primary': '#272933',
        'text-secondary': '#848691',
        'text-regular': '#50525C',
        'text-placeholder': '#B7B9C1',
        'text-white': '#FFFFFF',

        // 品牌蓝色
        'brand-blue': '#1677FF',
        'brand-blue-hover': '#69B1FF',
        'brand-blue-disabled': '#9ED0FF',
        'brand-blue-bg': '#CCE8FF',

        // 辅助黄色
        'yellow': '#FFD45E',
        'yellow-light': '#FFE387',

        // 辅助紫色
        'purple-hover': '#C3ABFF',
        'purple-bg': '#EBE0FF',

        // 辅助洋红色
        'magenta': '#FF266F',

        // 成功绿色
        'green': '#32C95A',
        'green-bg': '#E1FCE4',

        // 提醒橙色
        'orange-disabled': '#FFC88C',

        // 紫罗兰
        'violet': '#FEADFF',

        // 青色
        'cyan-disabled': '#A8F7EF',

        // 警告红色
        'danger-red': '#FF264A',
      },
      fontFamily: {
        'pingfang': ['"PingFang SC"', 'sans-serif'],
        'baidu-number': ['"Baidu Number Plus"', 'monospace'],
      },
      fontSize: {
        'stat': ['36px', { lineHeight: '36px' }],
        'page-title': ['22px', { lineHeight: '22px' }],
        'modal-title': ['20px', { lineHeight: '20px' }],
        'base': ['16px', { lineHeight: '16px' }],
        'card-text': ['14px', { lineHeight: '22px' }],
        'sidebar-text': ['14px', { lineHeight: '14px' }],
        'small': ['12px', { lineHeight: '12px' }],
        'privacy': ['14px', { lineHeight: '14px' }],
        'login-title': ['30px', { lineHeight: '32px' }],
      },
      borderRadius: {
        'card': '24px',
        'modal': '20px',
        'modal-lg': '24px',
        'btn': '12px',
        'input': '12px',
        'checkbox': '6px',
        'toolbar-btn': '9px',
        'toolbar': '16px',
        'dropdown': '8px',
        'toast': '40px',
        'avatar': '30px',
        'avatar-bottom': '36px',
        'editor-btn': '9px',
      },
      dropShadow: {
        'card': '2px 2px 10px rgba(0, 0, 0, 0.1)',
        'toast': '2px 2px 5px rgba(0, 0, 0, 0.1)',
      },
    },
  },
  plugins: [],
};
