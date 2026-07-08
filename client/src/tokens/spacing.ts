/** Figma 提取的间距 Design Tokens — 禁止修改 */

export const Spacing = {
  // 全局框架
  sidebarWidth: 72, // px
  canvasWidth: 1820, // px
  canvasHeight: 1010, // px

  // 模态框
  loginModalWidth: 400, // px
  postModalWidth: 600, // px

  // 卡片
  cardWidth: 300, // px
  cardPadding: 24, // px
  cardGap: 16, // px

  // 组件间距
  modalPaddingTop: 24,
  modalPaddingX: 24,
  modalPaddingBottom: 24,
  modalTitleGap: 12,
  modalContentGap: 24,

  // 表单间距
  formGroupGap: 40,
  inputGroupGap: 12,
  checkboxGap: 8,

  // Footer gap (用户名↔时间戳)
  footerTextGap: 6,
  footerItemGap: 8,

  // 点赞区
  likeGap: 4,

  // Sidebar
  sidebarMenuGap: 18,
  sidebarBlockGap: 24,
  sidebarVerticalPadding: 18,

  // 工具栏
  toolbarPadding: 12,
  toolbarGap: 20,

  // 顶部按钮组
  topButtonGap: 8,

  // 编辑器
  editorBtnGap: 9,
} as const;

export const Positions = {
  saveIndicatorRight: 16,
  saveIndicatorTop: 16,
  topButtonsRight: 20,
  topButtonsTop: 20,
} as const;
