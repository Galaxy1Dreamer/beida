# 实时评论墙 — 开发 Todo

> 优先级: **P0** = 核心功能（必须） > **P1** = 重要交互 > **P2** = 增强/待确认
> 状态: ✅ 已完成 | 🔧 已修复 | ⬜ 未开始 | ❌ 已移除

---

## ✅ P0 — 核心基础设施

### ✅ 1. 项目初始化

**任务内容**:
- [x] 初始化 React 项目（Vite + TypeScript）
- [x] 配置 CSS 方案（Tailwind CSS + Figma Token 映射）
- [x] 配置路由（React Router v6）
- [x] 配置字体（PingFang SC、Baidu Number Plus）
- [x] 建立 Design Token 文件（颜色/字体/间距/圆角）
- [x] 配置 Zustand（客户端状态）
- [x] 配置 TanStack Query v5（服务端状态）
- [x] Axios 实例（JWT 拦截器）

**涉及文件**: `tailwind.config.js`, `src/tokens/*`, `src/stores/*`, `src/services/api.ts`

---

### ✅ 2. 数据库设计

**任务内容**:
- [x] Prisma Schema: User + Comment + Like 三表
- [x] 种子数据: 10 用户 + 8 评论
- [x] SQLite 开发数据库
- [x] Zod 校验工具

**涉及文件**: `server/prisma/schema.prisma`, `server/prisma/seed.ts`, `server/src/utils/validate.ts`

---

### ✅ 3. 登录页

**对应 Figma Frame**: `323:2106` (登录) + `323:2859` (登录流程)

**页面**: `LoginPage`

**组件**:
- [x] `LoginModal` — 400px 居中模态框，rounded-[20px]
- [x] `Input` — h-[48px]，border `#E3E3E4`，rounded-[12px]
- [x] `Button` — h-[48px]，rounded-[12px]，disabled/active 双态
- [x] `Checkbox` — 16×16px，rounded-[6px]
- [x] `Toast` — rounded-[40px]，success/error 双态
- [x] `Overlay` — bg `#000311`，opacity 20%

**API**:
- [x] `POST /api/auth/login`
- [x] `POST /api/auth/register`

**State**: account, password, confirmPassword, autoLogin, isRegisterMode, loginStatus, errorMessage, showPassword

**涉及文件**: `client/src/pages/LoginPage.tsx`, `client/src/components/LoginModal.tsx`, `client/src/components/ui/*`

---

### ✅ 4. Sidebar（左侧主菜单）

**对应 Figma**: 全局组件

**组件**:
- [x] `Sidebar` — 72×1010px，bg white，border-r `#EDEDF0`
- [x] Logo — 29.922×30px SVG
- [x] Divider — 30×1px，bg `#EDEDF0`
- [x] `Avatar` — 文字头像（bg色 + 白色首字母）+ PNG头像占位
- [x] FeedbackButton — 36×36px，bordered，feedback-new 图标（-90° 旋转）
- [x] NotificationDot — 10×10px 红色圆点（left: 42px / 45px）
- [x] BottomUserAvatar — 登录页灰色图标，正常页用户头像

**API**:
- [x] `GET /api/users` — 用户列表

**State**: users, currentUser

**涉及文件**: `client/src/components/Sidebar/Sidebar.tsx`, `client/src/components/ui/Avatar.tsx`

---

### ✅ 5. Canvas（评论卡片墙）

**对应 Figma Frame**: `323:2349` (随机卡片墙) + `323:2007` (空状态)

**页面**: `CardWallPage` + `EmptyStatePage`

**组件**:
- [x] CardWall — 1820×1010px 画布，bg `#FAFAFC`
- [x] `StatsHeader` — "共反馈 {N} 条建议"
- [x] `SaveIndicator` — 右上角保存状态
- [x] Background SVG gradient

**API**:
- [x] `GET /api/comments` — 评论列表
- [x] `GET /api/comments/stats` — 统计信息

**涉及文件**: `client/src/pages/CardWallPage.tsx`, `client/src/pages/EmptyStatePage.tsx`

---

## ✅ P1 — 核心交互组件

### ✅ 6. Sticky Card（评论卡片）

**组件**:
- [x] `CommentCard` — 300px 宽，p-[24px]，rounded-[24px]，gap-[16px]
- [x] CardContent — 14px / 22px PingFang SC Medium
- [x] CardFooter — Avatar(30px) + 用户名(12px) + 时间戳(12px) + LikeButton
- [x] `CardBackBar` — 60×16px 旋转色条
- [x] 6 种颜色变体 (Purple/Green/Blue/PinkGradient/YellowGradient/OrangeGradient)
- [x] 5 种后色条 (Orange/Blue/Yellow/Violet/Cyan)
- [x] Loading skeleton（3 个脉冲灰块）

**API**:
- [x] `POST /api/comments` — 创建
- [x] `DELETE /api/comments/:id` — 删除（仅作者）
- [x] `PUT /api/comments/:id/position` — 编辑位置（仅作者）

**涉及文件**: `client/src/components/CommentCard/*`

---

### ✅ 7. 发表评论（富文本编辑器）

**对应 Figma Frame**: `323:2273` (发表建议)

**组件**:
- [x] `PostModal` — 600px 宽，border `#EDEDF0`，rounded-[24px]
- [x] ModalHeader — "发表新想法" + 关闭按钮 14×14px
- [x] 6 个格式工具按钮：Bold / Italic / Underline / Strikethrough / BulletList / OrderedList
- [x] 格式按钮 30×30px，rounded-[9px]，激活态 bg `#F5F6FA` + 颜色 `#1677FF`
- [x] RichTextArea — h-[300px]，16px / 16px PingFang SC Regular
- [x] SubmitButton — 200×48px，bg `#000311`，"马上发表"
- [x] Overlay 遮罩层

**API**: `POST /api/comments`

**涉及文件**: `client/src/components/RichTextEditor/PostModal.tsx`

---

### ✅ 8. BottomToolbar（底部工具栏）+ DropdownMenu

**组件**:
- [x] `BottomToolbar` — bg white，rounded-[16px]，drop-shadow，p-[12px]，gap-[20px]
- [x] AddButton — 36×36px，rounded-[12px]，激活态 bg `#1677FF`
- [x] CursorButton — 36×36px，rounded-[8px]
- [x] HandButton — 36×36px，rounded-[8px]
- [x] `DropdownMenu` — "发表建议" 菜单项 + 倒三角箭头

**涉及文件**: `client/src/components/Toolbar/*`

---

### ✅ 9. Drag（拖拽系统）

**组件**:
- [x] `DraggableCard` — 包装 CommentCard
- [x] 鼠标事件驱动（mousedown/mousemove/mouseup）
- [x] 仅 `activeTool === 'hand'` 时可拖拽
- [x] 拖拽结束 300ms debounce PUT 保存

**API**: `PUT /api/comments/:id/position`

**State**: cardPositions, isDragging, dragTargetId, dragOffset

**涉及文件**: `client/src/components/CommentCard/DraggableCard.tsx`, `client/src/hooks/useCardDrag.ts`

---

### ✅ 10. Like（点赞系统）

**组件**:
- [x] `LikeButton` — 16×16px heart SVG
- [x] 已点赞: 红色实心 `#FF266F` + 数字
- [x] 未点赞: 空心 `#848691` + 不显示数字
- [x] stopPropagation（不触发拖拽）
- [x] 🔧 **已修复**: unlike 从 DELETE 改为 POST（服务端 toggle 同时处理）

**API**:
- [x] `POST /api/comments/:id/like` — 点赞/取消点赞（toggle）

**State**: likedComments (Set), likeCounts (Record)

**涉及文件**: `client/src/components/CommentCard/LikeButton.tsx`

---

## ✅ P2 — 实时通信 + 增强

### ✅ 11. WebSocket（实时通信）

**组件**:
- [x] `useWebSocket` Hook
- [x] 指数退避重连: 1s → 2s → 4s → max 30s
- [x] 断连提示: 顶部黄色 "正在重新连接..." 横幅
- [x] 事件: `comment:new` / `comment:update` / `comment:delete` / `comment:like`

**涉及文件**: `client/src/hooks/useWebSocket.ts`, `server/src/websocket/wsServer.ts`

---

## ❌ 已移除/未实现

### ❌ 12. Emotion（情感分析/情绪标签）

| 项目       | 状态       |
| ---------- | ---------- |
| 计划       | P2，卡片右上角 6px 情绪圆点（绿/红/灰），后端关键词匹配 |
| Figma      | ❌ 无 UI 设计 |
| PDF        | ❌ 未强制要求 |
| **实际**   | **未实现** — 不存在于源代码中 |

---

### ✅ 14. 全局状态管理

- [x] `AuthStore` (Zustand) — isAuthenticated, currentUser, token, loginStatus
- [x] `UIStore` (Zustand) — activeTool, isPostModalOpen, isDropdownOpen, modalMode
- [x] `CommentStore` (Zustand) — comments, totalCount, cardPositions, likedComments, likeCounts

---

### 其他未实现功能

| 功能             | 状态      | 原因                        |
| ---------------- | --------- | --------------------------- |
| KPI 数据看板     | ❌ 未实现 | 非核心评论墙功能            |
| 评论搜索/筛选    | ❌ 未实现 | 非核心评论墙功能            |
| 通知面板         | ❌ 未实现 | Figma 只有红点，无面板设计  |
| 响应式布局       | ❌ 未实现 | Figma 仅 1820×1010 固定画布 |
| 暗色模式         | ❌ 未实现 | Figma 无设计                |

---

## 📊 完成度总结

| 优先级 | 总模块数 | 已完成 | 未实现 | 完成率 |
| ------ | -------- | ------ | ------ | ------ |
| P0     | 5        | 5      | 0      | 100%   |
| P1     | 5        | 5      | 0      | 100%   |
| P2     | 2        | 1      | 1      | 50%    |
| 其他   | 4        | 0      | 4      | 0%     |
| **合计** | **16** | **11** | **5**  | **69%** |

> 核心评论墙功能（登录 + Sidebar + 卡片墙 + 发表 + 点赞 + 拖拽 + WebSocket）已 100% 完成。
> 未实现功能均为 Figma 无设计或非核心需求的模块。
