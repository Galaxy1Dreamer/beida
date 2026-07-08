# 实时评论墙 (Real-time Comment Wall)

北大研究助理招聘设计题 — UI还原项目

---

## 技术栈

### 前端

| 类别         | 选型                                   | 理由                                                               |
| ------------ | -------------------------------------- | ------------------------------------------------------------------ |
| 框架         | **React 18 + TypeScript**        | Figma MCP 直接输出 React+Tailwind 代码，零转换成本                 |
| 构建工具     | **Vite 5**                       | 开发体验最佳，HMR 极快                                             |
| CSS          | **Tailwind CSS 3.4**             | 与 Figma MCP 输出 100% 匹配，Design Token 直接对应                 |
| 路由         | **React Router v6**              | 标准方案                                                           |
| 服务端状态   | **TanStack Query v5**            | 缓存/重取/乐观更新，专为实时数据设计                               |
| 客户端状态   | **Zustand**                      | 轻量，无 Boilerplate，比 Context 更适合复杂交互                    |
| 拖拽         | **原生鼠标事件 + 自定义 Hook**   | 支持旋转元素拖拽，debounced 300ms 保存                             |
| 富文本编辑器 | **原生 textarea + 格式工具栏**   | 6 种格式：加粗/倾斜/下划线/中划线/无序列表/有序列表                |
| WebSocket    | **原生 WebSocket + 自定义 Hook** | 轻量可控，配合 TanStack Query 做乐观更新                           |

### 后端

| 类别      | 选型                                          | 理由                                                 |
| --------- | --------------------------------------------- | ---------------------------------------------------- |
| 运行时    | **Node.js + Express.js**                | 最通用，生态丰富                                     |
| ORM       | **Prisma**                              | 类型安全，Migration 自动化，SQLite/PostgreSQL 双支持 |
| 数据库    | **SQLite（开发）→ PostgreSQL（生产）** | 开发零配置，生产可无缝切换                           |
| 认证      | **JWT (jsonwebtoken + bcrypt)**         | 无状态认证，适合 SPA                                 |
| WebSocket | **ws**                                  | Node.js 原生 WebSocket 库，轻量高性能                |
| 数据校验  | **Zod**                                 | 类型安全校验，与 TypeScript 完美配合                 |

---

## 项目结构

```
beida/
├── README.md                    # 本文件
├── DESIGN_SPEC.md               # 设计规范（Figma提取的全部Token + 组件规范）
├── TODO.md                      # 开发Todo清单（含完成状态）
│
├── client/                      # 前端项目
│   ├── index.html
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   ├── package.json
│   └── src/
│       ├── main.tsx             # 入口
│       ├── App.tsx              # 路由配置
│       │
│       ├── tokens/              # Figma Design Tokens
│       │   ├── colors.ts        # 所有颜色变量
│       │   ├── typography.ts    # 字体族/字号/字重/行高
│       │   ├── spacing.ts       # 间距系统
│       │   ├── radius.ts        # 圆角系统
│       │   └── index.ts
│       │
│       ├── types/               # TypeScript 类型定义
│       │   ├── user.ts
│       │   ├── comment.ts
│       │   ├── api.ts
│       │   └── index.ts
│       │
│       ├── components/          # 组件
│       │   ├── ui/              # 基础UI组件
│       │   │   ├── Button.tsx
│       │   │   ├── Input.tsx
│       │   │   ├── Checkbox.tsx
│       │   │   ├── Toast.tsx
│       │   │   ├── Overlay.tsx
│       │   │   └── Avatar.tsx
│       │   ├── Sidebar/
│       │   │   └── Sidebar.tsx
│       │   ├── CommentCard/
│       │   │   ├── CommentCard.tsx
│       │   │   ├── CardBackBar.tsx
│       │   │   ├── LikeButton.tsx
│       │   │   └── DraggableCard.tsx
│       │   ├── RichTextEditor/
│       │   │   └── PostModal.tsx
│       │   ├── Toolbar/
│       │   │   ├── BottomToolbar.tsx
│       │   │   └── DropdownMenu.tsx
│       │   ├── StatsHeader/
│       │   │   └── StatsHeader.tsx
│       │   └── SaveIndicator/
│       │       └── SaveIndicator.tsx
│       │
│       ├── pages/
│       │   ├── CardWallPage.tsx      # 评论卡片墙主页
│       │   ├── LoginPage.tsx         # 登录页
│       │   ├── EmptyStatePage.tsx    # 空状态页
│       │   └── NotFoundPage.tsx      # 404页面
│       │
│       ├── hooks/
│       │   ├── useWebSocket.ts       # WebSocket连接Hook
│       │   └── useCardDrag.ts        # 拖拽Hook
│       │
│       ├── stores/                   # Zustand Stores
│       │   ├── authStore.ts
│       │   ├── uiStore.ts
│       │   └── commentStore.ts
│       │
│       ├── services/                 # API服务层
│       │   ├── api.ts                # Axios封装 (JWT拦截器)
│       │   ├── authService.ts
│       │   ├── commentService.ts
│       │   └── userService.ts
│       │
│       └── styles/
│           └── globals.css           # Tailwind + 全局样式
│
├── server/                      # 后端项目
│   ├── tsconfig.json
│   ├── package.json
│   ├── prisma/
│   │   ├── schema.prisma        # 数据库Schema (User + Comment + Like)
│   │   └── seed.ts              # 种子数据 (10用户 + 8评论)
│   └── src/
│       ├── index.ts             # 入口（Express + WebSocket）
│       ├── routes/
│       │   ├── auth.ts
│       │   ├── comments.ts
│       │   └── users.ts
│       ├── middleware/
│       │   ├── auth.ts          # JWT验证中间件
│       │   └── errorHandler.ts
│       ├── services/
│       │   ├── authService.ts
│       │   ├── commentService.ts
│       │   └── userService.ts
│       ├── websocket/
│       │   └── wsServer.ts      # WebSocket服务
│       └── utils/
│           └── validate.ts      # Zod校验工具
│
└── package.json                 # 根 package.json（workspace 脚本）
```

---

## 设计决策（待确认项的处理）

| # | 问题                          | 决策                                                                                                                           | 状态 |
| - | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ---- |
| 1 | Emotion 情感分析 — Figma无UI | **不实现**：Figma 无 UI 设计，PDF 未强制要求                                                                                  | ❌ 已移除 |
| 2 | Loading骨架屏                 | **已实现**：卡片区显示3个脉冲灰块（300×200px, rounded-[24px]），模拟卡片加载态                                          | ✅ |
| 3 | 404/错误页面                  | **已实现**：居中 "404" 文字 + "页面不存在" + "返回首页" 按钮，使用 Figma Token                                                  | ✅ |
| 4 | 响应式                        | **不实现**：先做1820×1010固定画布                                                                                       | ❌ |
| 5 | 暗色模式                      | **不实现**                                                                                                               | ❌ |
| 6 | 卡片拖拽后位置持久化          | **已实现**：拖拽结束300ms后 PUT 保存到后端                                                                            | ✅ |
| 7 | WebSocket重连策略             | **已实现**：指数退避：初始1s → ×2 → max 30s。断连时显示顶部黄色提示条                                                | ✅ |
| 8 | 通知面板                      | **不实现**：Sidebar保留红点（Figma有），不展开通知列表Panel（Figma无此组件）                                           | ❌ |

---

## 核心功能清单

| 功能             | 状态 | 说明                                       |
| ---------------- | ---- | ------------------------------------------ |
| 登录/注册        | ✅    | JWT 认证 + bcrypt 密码加密                 |
| Sidebar 导航     | ✅    | 10 用户列表 + 通知红点 + 文字头像          |
| 评论卡片墙       | ✅    | 8 张卡片，6 种颜色变体，Fixed 位置         |
| 发表评论         | ✅    | 富文本格式工具栏（6 工具）                 |
| 点赞/取消点赞    | 🔧   | Toggle 同端点（已修复 unlike → POST）      |
| 卡片拖拽         | ✅    | 鼠标事件 + 位置持久化 + 300ms debounce     |
| 权限控制         | ✅    | 仅作者可删除/移动自己的卡片（403 保护）    |
| WebSocket 实时   | ✅    | 4 种事件广播 + 指数退避重连                |
| 保存状态指示     | ✅    | 右上角 Cloud check + 时间戳                |
| 统计标题         | ✅    | "共反馈 {N} 条建议"                        |

---

## 启动命令

```bash
# 克隆仓库
git clone https://github.com/Galaxy1Dreamer/beida.git
cd beida

# 安装所有依赖
cd client && npm install
cd ../server && npm install && npx prisma generate

# 初始化数据库 + 种子数据
cd server
npx prisma db push
npx ts-node prisma/seed.ts

# 启动开发环境
# Terminal 1: 后端
cd server
npm run dev          # Express + WebSocket on :3001

# Terminal 2: 前端
cd client
npm run dev          # Vite on :5173
```

---

## 测试账号

| 账号                          | 密码      | 用户名 |
| ----------------------------- | --------- | ------ |
| `coolchenfgeng@gmail.com`    | `123456`  | 刘星   |
| `zhaoxin@talon.com`          | `123456`  | 赵欣   |
| `wangmeili@talon.com`        | `123456`  | 王美丽 |
| `wuchangshuo@talon.com`      | `123456`  | 吴昌硕 |
| `dongqichang@talon.com`      | `123456`  | 董其昌 |
| `cuixiaolin@talon.com`       | `123456`  | 崔晓琳 |

---

## 核心数据流

```
用户操作 → Zustand（乐观更新）→ API Request（TanStack Query）
                                        ↓
                              Express Route → Prisma → SQLite
                                        ↓
                              成功 → WebSocket Broadcast → 其他客户端
                              失败 → Rollback Zustand + Toast错误

WebSocket 接收 → TanStack Query invalidate → 组件重渲染
```

---

## API 端点

### Auth
| 方法 | 路径                | 认证 | 说明     |
| ---- | ------------------- | ---- | -------- |
| POST | `/api/auth/login`   | 无   | 登录     |
| POST | `/api/auth/register`| 无   | 注册     |
| GET  | `/api/auth/me`      | JWT  | 当前用户 |

### Comments
| 方法   | 路径                         | 认证 | 说明                          |
| ------ | ---------------------------- | ---- | ----------------------------- |
| GET    | `/api/comments`              | 无   | 获取所有评论                  |
| GET    | `/api/comments/stats`        | 无   | 评论统计                      |
| POST   | `/api/comments`              | JWT  | 创建评论 + WS 广播            |
| PUT    | `/api/comments/:id/position` | JWT  | 更新位置（仅作者，否则 403）  |
| DELETE | `/api/comments/:id`          | JWT  | 删除评论（仅作者，否则 403）  |
| POST   | `/api/comments/:id/like`     | JWT  | 点赞/取消点赞 toggle          |

### Users
| 方法 | 路径         | 认证 | 说明       |
| ---- | ------------ | ---- | ---------- |
| GET  | `/api/users` | 无   | 用户列表   |

### WebSocket
| 事件             | 方向          | 说明           |
| ---------------- | ------------- | -------------- |
| `comment:new`    | Server → All  | 新评论创建     |
| `comment:update` | Server → All  | 卡片位置更新   |
| `comment:delete` | Server → All  | 评论删除       |
| `comment:like`   | Server → All  | 点赞/取消点赞  |

---

## 参考文档

- [DESIGN_SPEC.md](./DESIGN_SPEC.md) — 完整设计规范（Figma Token + 组件规格）
- [TODO.md](./TODO.md) — 开发 Todo 清单（含完成状态）
