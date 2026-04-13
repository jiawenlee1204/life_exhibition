# 本周人生展览馆 🎨

一个高审美的"数字策展装置"，帮助你把本周发生的生活小事，策展成一场属于你自己的微型展览。

**核心理念**：*你这周也值得被认真陈列* ✨

---

## ✨ 功能特性

- 🤖 **AI 智能策展**：自动生成富有意境的展览文案
- 🎨 **4 种排版风格**：网格、时间线、杂志、画廊 - 随时切换展览呈现方式
- 📱 **完美适配**：精心设计的移动端体验
- ✨ **强交互体验**：每个 hover 都有精心设计的动效
- 📸 **高审美设计**：深色主题 + neon 发光效果 + 渐变色彩
- 📤 **分享功能**：生成高清海报，一键分享到社交平台
- ✏️ **编辑自由**：随时编辑展览文案和排版风格

---

## 🚀 快速开始

### 前置要求

- Node.js 16+
- npm 或 yarn

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

复制 `.env.example` 为 `.env.local`，并填入你自己的配置：

```bash
# Deepseek API Key - 从 https://platform.deepseek.com 获取
VITE_DEEPSEEK_API_KEY=sk-xxx...

# Supabase 配置（也可以保持默认）
VITE_SUPABASE_URL=https://gtvekjfwaizsnvntvoaf.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd0dmVramZ3YWl6c252bnR2b2FmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYwNTc5MDYsImV4cCI6MjA5MTYzMzkwNn0.E7isR0LM3mzUkLz1aYGnboeru7JS2WGYAXuTW6Qjv3Q
```

### 3. 配置 Supabase（仅首次使用）

参考 `SUPABASE_SETUP.md` 文件，在 Supabase 管理界面中运行 SQL 脚本创建必要的表和存储桶。

### 4. 启动开发服务器

```bash
npm run dev
```

应用将在 `http://localhost:5173` 打开。

---

## 📖 使用流程

### 创建展览

1. 进入首页，点击"创建新展览"
2. 输入本周发生的事件描述（越详细越好）
3. 为每个事件上传一张照片（可选）
4. 点击"生成展览"
5. AI 自动生成展览标题、引言和每个事件的策展文案

### 浏览展览

- 使用底部工具栏切换不同的排版风格：
  - **网格**：高效浏览，一目了然
  - **时间线**：强调时间顺序，适合叙事
  - **杂志**：不规则排版，视觉冲击力强
  - **画廊**：美术馆风格，高级感十足

### 编辑展览

- 点击任何卡片上的"编辑"按钮进行文案修改
- 点击"分享"按钮获得分享链接或下载海报

### 分享展览

- **复制链接**：分享展览链接给朋友
- **社交媒体**：一键分享到微博等平台
- **下载海报**：生成高清图片，适合发到任何地方

---

## 🛠 技术栈

| 技术 | 用途 |
|------|------|
| React 18 | 前端框架 |
| TypeScript | 类型安全 |
| Tailwind CSS | 样式框架 |
| Framer Motion | 动画库 |
| Vite | 构建工具 |
| Supabase | 后端数据库 + 存储 |
| Deepseek API | AI 文案生成 |
| html2canvas | 截图分享 |

---

## 📁 项目结构

```
src/
├── components/          # React 组件
│   ├── Editor.tsx      # 编辑器组件
│   ├── ExhibitionCard.tsx # 展览卡片
│   ├── ExhibitionDisplay.tsx # 展览主显示
│   ├── ControlBar.tsx  # 底部控制栏
│   ├── SettingsModal.tsx # 设置模态框
│   ├── ShareModal.tsx  # 分享模态框
│   └── layouts/        # 4 种布局组件
├── pages/              # 页面
│   ├── CreatePage.tsx  # 创建展览页
│   └── ExhibitionPage.tsx # 展览展示页
├── services/           # 外部API 集成
│   ├── deepseekAPI.ts  # Deepseek API
│   └── supabaseClient.ts # Supabase 客户端
├── hooks/              # 自定义 hooks
│   └── useExhibition.ts # 展览数据管理
├── utils/              # 工具函数
│   └── styleRandomizer.ts # 样式随机生成
├── types/              # TypeScript 类型
├── App.tsx            # 主应用
└── index.css          # 全局样式
```

---

## 🎨 设计亮点

### 色彩方案
- **主色**：深色背景 (#0f172a)
- **强调色**：紫色、粉色、蓝色、绿色渐变
- **glow 效果**：neon 风格的发光边框

### 动效设计
- ✨ 卡片 hover：缩放 + 阴影加强
- ✨ 图片 hover：亮度提升 + glow 强化
- ✨ 页面加载：卡片级联出现动画
- ✨ 布局切换：平滑过渡动画
- ✨ 按钮点击：涟漪效果

### 响应式设计
- 手机 (< 768px)：单列布局
- 平板 (768px - 1024px)：2 列布局
- 桌面 (> 1024px)：3 列布局

---

## 🔐 API Key 管理

### Deepseek API

1. 访问 https://platform.deepseek.com
2. 注册或登录
3. 创建 API Key
4. 在应用中输入 API Key（存储在本地，不发送到服务器）

**成本说明**：Deepseek 的 API 费用很低廉，生成一个展览大约需要 0.01-0.05 元。

### Supabase

已预配置使用作者的 Supabase 项目。如果需要自己的项目：

1. 访问 https://supabase.com
2. 创建新项目
3. 按照 `SUPABASE_SETUP.md` 配置数据库和存储


---

## 🚢 部署指南

### 部署到 Vercel（推荐）

1. 将代码推送到 GitHub
2. 在 Vercel 导入项目
3. 设置环境变量：
   - `VITE_DEEPSEEK_API_KEY`
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. 点击"Deploy"

### 部署到其他平台

```bash
# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

输出文件在 `dist` 目录，可以部署到任何静态文件托管服务。

---

## 🐛 故障排除

### 问题：无法生成展览

**解决方案**：确保 Deepseek API Key 正确，且账户有充足的余额。

### 问题：图片上传失败

**解决方案**：确保 Supabase Storage 中的 `exhibitions` 桶是公开的，且 RLS 策略允许公开访问。

### 问题：无法保存展览

**解决方案**：检查浏览器控制台是否有错误信息，确保 Supabase 数据库表已创建。

---

## 📝 许可证

MIT License

---

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

## 💡 未来计划

- [ ] 用户认证和个人展览历史
- [ ] 更多排版风格
- [ ] 协作展览功能
- [ ] 展览评论和点赞
- [ ] AI 图片优化和处理
- [ ] 多语言支持

---

## 📧 联系方式

有问题或建议？欢迎联系！

---

**记住**：原来你这周也值得被认真陈列 ✨
