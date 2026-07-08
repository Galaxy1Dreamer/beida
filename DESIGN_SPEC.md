# 实时评论墙 — 完整设计规范 (Design Spec)

> **来源**: Figma 原型（文件 Key: `4IA3wkwM1cFQuPHYIqsJPb`）+ PDF 需求文档
> **原则**: UI 还原项目 — Figma 颜色/字体/间距/圆角 100% 复刻，不得修改
> **冲突处理**: 交互逻辑以 PDF 为准，视觉样式以 Figma 为准

---

## 一、页面与 Figma Frame 对应表

| #   | Frame 名称       | Node ID    | 宽 × 高      | 页面用途                               |
| --- | ---------------- | ---------- | ------------ | -------------------------------------- |
| 1   | 空 (Empty State) | `323:2007` | 1820 × 1010  | 评论墙初始状态：Sidebar + 工具栏       |
| 2   | 登录 (Login)     | `323:2106` | 1820 × 1010  | 未登录状态：背景卡片 + 登录弹窗        |
| 3   | 登录流程         | `323:2859` | 1820 × 1010  | 登录流程 × 4 状态展示                  |
| 4   | 发表建议 (Post)  | `323:2273` | 1820 × 1010  | 富文本编辑器弹窗                       |
| 5   | 随机卡片墙       | `323:2349` | 1820 × 1010  | 完整评论卡片墙（8 张卡片 + 统计）      |
| 6   | 未登录入口       | `323:2062` | 1820 × 1010  | 嵌套在 `323:2007` 内 — 登录入口页      |

---

## 二、全局色彩系统

> 所有颜色从 Figma MCP `get_design_context` 直接提取，**禁止修改**。

### 2.1 背景色

| Token                   | Hex       | 用途                        |
| ----------------------- | --------- | --------------------------- |
| 中性色/Extra-light Fill | `#FAFAFC` | 页面主背景                  |
| 中性色/White2           | `#FFFFFF` | 卡片/模态框/Sidebar 背景    |
| 中性色/Lighter Fill     | `#F5F6FA` | Disabled 按钮背景           |
| 中性色/IMClickhover     | `#D7D7D9` | 登录流程页背景              |

### 2.2 边框/分割线

| Token                 | Hex       | 用途                                     |
| --------------------- | --------- | ---------------------------------------- |
| 中性色/Base Border    | `#E3E3E4` | Input 边框、按钮边框                     |
| 中性色/Light Fill     | `#EDEDF0` | Sidebar 右侧边框、分割线、Checkbox 边框  |

### 2.3 文字颜色

| Token                      | Hex       | 用途                                       |
| -------------------------- | --------- | ------------------------------------------ |
| Font&icon/Basic Black      | `#000311` | 主要文字、按钮背景、Sidebar 填充文字       |
| Font&icon/Primary Text     | `#272933` | 标题文字                                   |
| Font&icon/Secondary Text   | `#848691` | 时间戳、辅助文字                           |
| Font&icon/Regular Text     | `#50525C` | Checkbox 文字                              |
| Font&icon/Placeholder Text | `#B7B9C1` | Input placeholder、保存状态、Disabled 按钮 |
| Font&icon/Blank Fill       | `#FFFFFF` | 白色文字                                   |

### 2.4 品牌/功能色

| Token                    | Hex       | 用途                       |
| ------------------------ | --------- | -------------------------- |
| 品牌蓝色/6 Normal        | `#1677FF` | 链接文字、Checkbox、工具栏 |
| 品牌蓝色/4 Hover         | `#69B1FF` | Avatar 背景（Z 标记）      |
| 品牌蓝色/3 Disabled      | `#9ED0FF` | 卡片后色条                 |
| 品牌蓝色/2               | `#CCE8FF` | 卡片背景（蓝色）           |
| 辅助黄色/4               | `#FFD45E` | Avatar 背景（刘标记）      |
| 辅助黄色/3               | `#FFE387` | 卡片后色条                 |
| 辅助紫色/4 Hover         | `#C3ABFF` | Avatar 背景（C 标记）      |
| 辅助紫色/2               | `#EBE0FF` | 卡片背景（紫色）           |
| 辅助洋红色/6             | `#FF266F` | ❤️ 已点赞爱心 + 数字       |
| 成功绿色/6 Normal        | `#32C95A` | 成功 Toast 图标            |
| 成功绿色/2               | `#E1FCE4` | 卡片背景（绿色）           |
| 提醒橙色/3 Disabled      | `#FFC88C` | 卡片后色条                 |
| 辅助紫罗兰色/3           | `#FEADFF` | 卡片后色条                 |
| 辅助青色/3 Disabled      | `#A8F7EF` | 卡片后色条                 |
| 警告红色/6 Normal        | `#FF264A` | 输入框错误边框             |

### 2.5 效果

| 效果       | 值                                                                                              |
| ---------- | ----------------------------------------------------------------------------------------------- |
| 中层投影   | `2px 2px 10px rgba(0,0,0,0.1)` 或 `drop-shadow-[2px_2px_5px_rgba(0,0,0,0.1)]`                  |
| 遮罩层     | `#000311` at 20% opacity                                                                        |
| 卡片渐变粉 | `linear-gradient(90deg, rgba(255,201,212,0.6)…), linear-gradient(90deg, #fff…)`                 |
| 卡片渐变黄 | `linear-gradient(90deg, rgba(255,241,184,0.6)…), linear-gradient(90deg, #fff…)`                 |
| 卡片渐变橙 | `linear-gradient(90deg, rgba(255,222,184,0.6)…), linear-gradient(90deg, #fff…)`                 |

---

## 三、字体系统

> 所有字体从 Figma MCP 直接提取，**禁止修改**。

| 样式名             | 字体族                         | 字重   | 字号  | 行高  | 用途               |
| ------------------ | ------------------------------ | ------ | ----- | ----- | ------------------ |
| Stat               | `Baidu Number Plus`            | 500    | 36px  | 36px  | 统计数字           |
| Page Title         | `PingFang SC`                  | 400    | 22px  | 22px  | 页面标题           |
| Modal Title        | `PingFang SC`                  | 500    | 20px  | 20px  | 模态框标题         |
| Body               | `PingFang SC`                  | 400    | 16px  | 16px  | 正文               |
| Button             | `PingFang SC`                  | 500    | 16px  | 24px  | 按钮文字           |
| Card Text          | `PingFang SC`                  | 500    | 14px  | 22px  | 卡片正文           |
| Sidebar Text       | `PingFang SC`                  | 400    | 14px  | 14px  | Sidebar 文字       |
| Caption            | `PingFang SC`                  | 400    | 12px  | 12px  | 用户名/时间戳      |
| Privacy            | `PingFang SC`                  | 400    | 14px  | 14px  | 隐私政策文字       |
| Login Title        | `PingFang SC`                  | 400    | 30px  | 32px  | 登录大标题         |
| Toast              | `PingFang SC`                  | 400    | 14px  | 14px  | Toast 提示         |

---

## 四、间距系统

| Token                    | 值    | 用途                        |
| ------------------------ | ----- | --------------------------- |
| `sidebarWidth`           | 72px  | 左侧导航栏宽度              |
| `canvasWidth`            | 1820px | 画布宽度                   |
| `canvasHeight`           | 1010px | 画布高度                   |
| `loginModalWidth`        | 400px | 登录模态框宽度              |
| `postModalWidth`         | 600px | 发表评论模态框宽度          |
| `cardWidth`              | 300px | 评论卡片宽度                |
| `cardPadding`            | 24px  | 卡片内边距                  |
| `cardGap`                | 16px  | 卡片内部间距                |
| `footerTextGap`          | 6px   | 用户名 ↔ 时间戳间距         |
| `footerItemGap`          | 8px   | 头像 → 用户信息间距         |
| `sidebarMenuGap`         | 18px  | Sidebar 菜单项间距          |
| `sidebarBlockGap`        | 24px  | Sidebar 区块间距            |
| `toolbarPadding`         | 12px  | 工具栏内边距                |
| `toolbarGap`             | 20px  | 工具栏按钮间距              |
| `editorBtnGap`           | 9px   | 编辑器按钮间距              |
| `topButtonGap`           | 8px   | 顶部按钮间距                |

---

## 五、圆角系统

| Token               | 值    | 用途                           |
| ------------------- | ----- | ------------------------------ |
| `card`              | 24px  | 评论卡片                       |
| `modal`             | 20px  | 登录模态框                     |
| `modalLg`           | 24px  | 发表评论模态框                 |
| `button`            | 12px  | 按钮                           |
| `input`             | 12px  | 输入框                         |
| `checkbox`          | 6px   | 复选框                         |
| `toolbar`           | 16px  | 底部工具栏                     |
| `toolbarBtnActive`  | 12px  | 工具栏添加按钮（激活态）       |
| `toolbarBtn`        | 8px   | 工具栏光标/手形按钮            |
| `dropdown`          | 8px   | 下拉菜单项                     |
| `toast`             | 40px  | Toast 提示                     |
| `avatar`            | 30px  | 卡片内头像                     |
| `avatarFull`        | 36px  | Sidebar 头像                   |
| `editorBtn`         | 9px   | 富文本编辑器工具按钮           |

---

## 六、组件规范

### 6.1 Sidebar（左侧导航栏）

- **尺寸**: 72 × 1010px
- **背景**: `#FFFFFF`
- **右边框**: `1px solid #EDEDF0`
- **垂直内边距**: 18px
- **区块间距**: 24px

**内部结构（从上到下）**:

1. **Logo** — 29.922 × 30px，SVG（黑色圆角矩形 + 白色三角形）
2. **分割线** — 30 × 1px，`#EDEDF0`
3. **用户头像列表** — 36 × 36px，间距 18px
   - 文字头像：圆角 30px，背景色 + 白色首字母
   - PNG 头像：`人物01` ~ `人物06`（当前用文字头像替代）
   - 前 4 个用户有红色通知圆点（10 × 10px，`#FF266F`，left: 42px）
4. **反馈按钮** — 36 × 36px，border + feedback-new 图标（-90° 旋转）
5. **底部用户区**
   - 登录页：`#E3E3E4` 灰色圆形 + 用户图标
   - 正常页：最后一个用户头像 + 通知圆点（left: 45px）

### 6.2 CommentCard（评论卡片）

- **宽度**: 300px
- **内边距**: 24px
- **圆角**: 24px
- **内部间距**: 16px (flex-col)
- **文字**: PingFang SC Medium 14px / 22px / `#000311`

**卡片颜色变体**:

| 变体         | 背景                                    |
| ------------ | --------------------------------------- |
| Purple       | `#EBE0FF`                               |
| Green        | `#E1FCE4`                               |
| Blue         | `#CCE8FF`                               |
| PinkGradient | 粉色渐变 overlay                        |
| YellowGradient | 黄色渐变 overlay                      |
| OrangeGradient | 橙色渐变 overlay                      |

**卡片 Footer**:
- Avatar 30px + 用户名 12px `#000311` + 时间戳 12px `#848691`
- 头像 → 信息间距 8px，用户名 ↔ 时间戳间距 6px
- 右侧 LikeButton

**CardBackBar（装饰色条）**:
- 60 × 16px，带旋转 transform
- 颜色: orange `#FFC88C`, blue `#9ED0FF`, yellow `#FFE387`, violet `#FEADFF`, cyan `#A8F7EF`

### 6.3 LikeButton（点赞按钮）

- **图标**: 16 × 16px 心形 SVG
- **已点赞**: 实心红色 `#FF266F` + 数字（16px Magenta）
- **未点赞**: 空心 `#848691` + 不显示数字
- **点击**: `stopPropagation`（不触发卡片拖拽）
- **交互**: 同一端点 POST toggle（已点赞 → 取消，未点赞 → 点赞）

### 6.4 LoginModal（登录模态框）

- **尺寸**: 400px 宽，居中
- **背景**: `#FFFFFF`
- **圆角**: 20px
- **内边距**: 24px (top + x)，24px (bottom)
- **标题**: "账号登录解锁更多功能" / "注册为Talon用户"，20px PingFang SC Medium `#272933`
- **Input**: h-[48px]，border `#E3E3E4`，rounded-[12px]
  - 错误态 border `#FF264A`
  - Placeholder 颜色 `#B7B9C1`
  - 密码可见/隐藏 toggle 18 × 18px 图标
- **Button**: h-[48px]，rounded-[12px]
  - Disabled: bg `#F5F6FA` text `#B7B9C1`
  - Active: bg `#000311` text `#FFFFFF`
- **Checkbox**: 16 × 16px，rounded-[6px]
  - 选中: bg `#1677FF` + 白色 checkmark 10 × 10px
  - 未选中: bg `#FFFFFF` border `#EDEDF0`
- **隐私政策**: 14px，`#848691`，链接 `#1677FF`
- **Toast**: rounded-[40px]，drop-shadow，成功(绿色圆圈+白色勾) / 错误(红色圆圈+白色X)，3秒自动消失

### 6.5 PostModal（发表评论模态框）

- **尺寸**: 600px 宽，居中
- **背景**: `#FFFFFF`
- **边框**: `1px solid #EDEDF0`
- **圆角**: 24px
- **内边距**: 20px
- **标题**: "发表新想法"，16px PingFang SC Medium `#000311`
- **关闭按钮**: 14 × 14px SVG

**富文本工具栏**: 6 个工具按钮（30 × 30px，rounded-[9px]，间距 9px）
1. **Bold** — 加粗 SVG 图标
2. **Italic** — 倾斜 SVG 图标
3. **Underline** — 下划线 SVG 图标
4. **Strikethrough** — 中划线 SVG 图标
5. **Bullet List** — 无序列表 SVG 图标
6. **Ordered List** — 有序列表 SVG 图标

- 激活态: bg `#F5F6FA`，颜色 `#1677FF`
- 默认态: 颜色 `#000311`

**文本区**: h-[300px]，16px PingFang SC Regular leading-[16px] `#000311`

**提交按钮**: 200 × 48px，bg `#000311`，文字 "马上发表"
- Disabled: bg `#F5F6FA` text `#B7B9C1`

### 6.6 BottomToolbar（底部工具栏）

- **背景**: `#FFFFFF`
- **圆角**: 16px
- **投影**: drop-shadow
- **内边距**: 12px
- **按钮间距**: 20px

**三个工具按钮**（36 × 36px）:
1. **Add（添加）** — rounded-[12px]，激活态 bg `#1677FF` 白色图标
2. **Cursor（光标）** — rounded-[8px]，激活/hover bg `#F5F6FA`
3. **Hand（手形）** — rounded-[8px]，激活/hover bg `#F5F6FA`

### 6.7 DropdownMenu（下拉菜单）

- **菜单项**: "发表建议"，h-[36px]，px-[12px]，rounded-[8px]
- **背景**: `#FFFFFF`
- **文字**: 14px `#000311`
- **箭头**: 倒三角 SVG 24 × 7.111px
- **容器**: drop-shadow

### 6.8 StatsHeader（统计标题）

- **文字结构**: "共反馈" + `{数字}` + "条建议"
- **"共反馈" / "条建议"**: 22px `#848691` PingFang SC Regular leading-[22px]
- **数字**: 36px Baidu Number Plus Medium leading-[36px] `#000311`
- **间距**: gap-[4px]

### 6.9 SaveIndicator（保存状态）

- **图标**: Cloud check 18 × 18px SVG
- **文字**: `{时间} 已保存/已更新`，14px `#B7B9C1` PingFang SC Regular leading-[14px]
- **间距**: gap-[4px]

### 6.10 Toast

- **圆角**: 40px
- **投影**: drop-shadow
- **成功**: 绿色圆圈 `#32C95A` + 白色勾
- **错误**: 红色圆圈 `#FF264A` + 白色 X
- **文字**: 14px PingFang SC Regular
- **自动消失**: 3 秒

### 6.11 Overlay（遮罩层）

- **背景**: `#000311`
- **透明度**: 20%
- **点击**: 关闭下方弹窗

### 6.12 Avatar（头像）

- **文字头像**: 圆形，背景色 + 白色首字母
- **PNG 头像**: `人物01` ~ `人物06` → 当前使用文字头像占位
- **尺寸**: 卡片内 30px，Sidebar 36px

---

## 七、交互逻辑

### 7.1 登录/注册

- 右上角 "注册" / "登录" 按钮（w-[100px] h-[40px]）
- 注册: outline 样式（bg-white border）
- 登录: primary 样式（bg `#000311` + 用户图标）
- 登录成功后自动跳转 `/wall`
- JWT Token 存储在 localStorage

### 7.2 卡片墙主交互

**三种工具模式**（底部工具栏切换）:
- **Add（添加）**: 打开发表评论弹窗
- **Cursor（光标）**: 浏览模式（默认）
- **Hand（手形）**: 拖拽模式

**拖拽**:
- 鼠标事件（mousedown / mousemove / mouseup）
- 仅 Hand 模式下可拖拽
- 拖拽结束 300ms 后 PUT 保存位置到后端
- 拖拽时光标 grab/grabbing，z-index 100

**点赞**:
- 点击心形图标 toggle（POST 同一端点处理点赞/取消）
- 停止事件传播（不触发拖拽）
- 点赞数实时广播

**卡片权限**:
- ✅ 自己的卡片：可编辑、可删除、可拖拽
- ❌ 他人卡片：只读 + 可点赞
- 删除/移动他人卡片 → 403 "只能删除/移动自己的卡片"

### 7.3 WebSocket 实时同步

**事件类型**:

| 事件             | 方向          | 触发时机       |
| ---------------- | ------------- | -------------- |
| `comment:new`    | Server → All  | 新评论创建     |
| `comment:update` | Server → All  | 卡片位置更新   |
| `comment:delete` | Server → All  | 评论删除       |
| `comment:like`   | Server → All  | 点赞/取消点赞  |

**重连策略**: 指数退避
- 初始延迟: 1000ms
- 倍数: ×2
- 最大延迟: 30000ms
- 断连提示: 顶部黄色 "正在重新连接..." 横幅

---

## 八、API 端点

### Auth

| 方法 | 路径                | 认证 | 说明     |
| ---- | ------------------- | ---- | -------- |
| POST | `/api/auth/login`   | 无   | 登录     |
| POST | `/api/auth/register` | 无   | 注册     |
| GET  | `/api/auth/me`      | JWT  | 当前用户 |

### Comments

| 方法   | 路径                         | 认证 | 说明                     |
| ------ | ---------------------------- | ---- | ------------------------ |
| GET    | `/api/comments`              | 无   | 获取所有评论             |
| GET    | `/api/comments/stats`        | 无   | 评论统计                 |
| POST   | `/api/comments`              | JWT  | 创建评论 + WS 广播       |
| PUT    | `/api/comments/:id/position` | JWT  | 更新位置（仅作者）       |
| DELETE | `/api/comments/:id`          | JWT  | 删除评论（仅作者）       |
| POST   | `/api/comments/:id/like`     | JWT  | 点赞/取消点赞 toggle     |

### Users

| 方法 | 路径          | 认证 | 说明         |
| ---- | ------------- | ---- | ------------ |
| GET  | `/api/users`  | 无   | 用户列表     |

---

## 九、数据库 Schema

### User

| 字段             | 类型     | 说明                          |
| ---------------- | -------- | ----------------------------- |
| id               | String   | PK, UUID                      |
| account          | String   | 唯一，邮箱格式                |
| passwordHash     | String   | bcrypt 加密                   |
| username         | String   | 显示名称                      |
| avatarType       | String   | `人物01-06` 或 `text`         |
| avatarText       | String   | 首字母（如 "刘"/"C"/"Z"）     |
| avatarBgColor    | String   | 头像背景色                    |
| createdAt        | DateTime |                               |
| updatedAt        | DateTime |                               |

### Comment

| 字段             | 类型     | 说明                          |
| ---------------- | -------- | ----------------------------- |
| id               | String   | PK, UUID                      |
| content          | String   | 评论文本内容                  |
| cardColor        | String   | 卡片背景色枚举                |
| backBarColor     | String   | 后色条颜色                    |
| positionX        | Int      | 卡片 X 坐标                   |
| positionY        | Int      | 卡片 Y 坐标                   |
| rotation         | Int      | 旋转角度（-10° / 10°）        |
| backBarRotation  | Int      | 后色条旋转角度（-20° / -40°） |
| userId           | String   | FK → User                     |
| createdAt        | DateTime |                               |
| updatedAt        | DateTime |                               |

### Like

| 字段      | 类型     | 说明                           |
| --------- | -------- | ------------------------------ |
| id        | String   | PK, UUID                       |
| userId    | String   | FK → User                      |
| commentId | String   | FK → Comment                   |
| createdAt | DateTime |                                |
|           |          | `@@unique([userId, commentId])` |

---

## 十、种子数据

### 用户（10 人）

| # | 用户名 | 头像类型 | 头像文字 | 背景色     |
| - | ------ | -------- | -------- | ---------- |
| 1 | 陈明   | `人物01` | 陈       | `#FFD45E`  |
| 2 | 李华   | `人物02` | 李       | `#69B1FF`  |
| 3 | 刘星   | `text`   | 刘       | `#FFD45E`  |
| 4 | 赵欣   | `人物04` | 赵       | `#32C95A`  |
| 5 | 王美丽 | `人物03` | 王       | `#FFC88C`  |
| 6 | 吴昌硕 | `人物02` | 吴       | `#69B1FF`  |
| 7 | 陈晨   | `text`   | C        | `#C3ABFF`  |
| 8 | 董其昌 | `人物06` | 董       | `#FEADFF`  |
| 9 | 崔晓琳 | `人物01` | 崔       | `#FFD45E`  |
| 10| 张伟   | `text`   | Z        | `#69B1FF`  |

**登录账号**: `coolchenfgeng@gmail.com` / `123456`

---

## 十一、未实现功能

以下功能在设计阶段讨论过但**未在当前代码中实现**：

| 功能             | 状态         | 原因                         |
| ---------------- | ------------ | ---------------------------- |
| 情绪分析/情感标签 | ❌ 未实现    | Figma 无 UI，PDF 未强制要求  |
| 通知面板          | ❌ 未实现    | Figma 只有红点，无面板设计   |
| KPI 数据看板      | ❌ 未实现    | 不属于核心评论墙功能         |
| 评论搜索/筛选     | ❌ 未实现    | 同上                         |
| 响应式布局        | ❌ 未实现    | Figma 仅 1820×1010 固定画布  |
| 暗色模式          | ❌ 未实现    | Figma 无设计                 |
