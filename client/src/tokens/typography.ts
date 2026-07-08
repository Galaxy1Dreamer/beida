/** Figma 提取的字体 Design Tokens — 禁止修改 */

export const FontFamily = {
  PingFang: '"PingFang SC", sans-serif',
  BaiduNumber: '"Baidu Number Plus", monospace',
} as const;

export const Typography = {
  // 统计数字 36/36
  stat: {
    fontFamily: FontFamily.BaiduNumber,
    fontWeight: 500,
    fontSize: '36px',
    lineHeight: '36px',
  },

  // 页面标题 22/22
  pageTitle: {
    fontFamily: FontFamily.PingFang,
    fontWeight: 400,
    fontSize: '22px',
    lineHeight: '22px',
  },

  // 模态框标题 20/20
  modalTitle: {
    fontFamily: FontFamily.PingFang,
    fontWeight: 500,
    fontSize: '20px',
    lineHeight: '20px',
  },

  // 按钮/正文 16/16
  body: {
    fontFamily: FontFamily.PingFang,
    fontWeight: 400,
    fontSize: '16px',
    lineHeight: '16px',
  },

  // 按钮 16/24 (按钮内文字)
  button: {
    fontFamily: FontFamily.PingFang,
    fontWeight: 500,
    fontSize: '16px',
    lineHeight: '24px',
  },

  // 卡片正文 14/22
  cardText: {
    fontFamily: FontFamily.PingFang,
    fontWeight: 500,
    fontSize: '14px',
    lineHeight: '22px',
  },

  // Sidebar文字 14/14
  sidebarText: {
    fontFamily: FontFamily.PingFang,
    fontWeight: 400,
    fontSize: '14px',
    lineHeight: '14px',
  },

  // 用户名/时间戳 12/12
  caption: {
    fontFamily: FontFamily.PingFang,
    fontWeight: 400,
    fontSize: '12px',
    lineHeight: '12px',
  },

  // 隐私政策 14/14
  privacy: {
    fontFamily: FontFamily.PingFang,
    fontWeight: 400,
    fontSize: '14px',
    lineHeight: '14px',
  },

  // 登录大标题 30/32
  loginTitle: {
    fontFamily: FontFamily.PingFang,
    fontWeight: 400,
    fontSize: '30px',
    lineHeight: '32px',
  },

  // Toast 14/14
  toast: {
    fontFamily: FontFamily.PingFang,
    fontWeight: 400,
    fontSize: '14px',
    lineHeight: '14px',
  },
} as const;
