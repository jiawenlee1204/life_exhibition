# 🚀 本周人生展览馆 - 快速入门（5 分钟）

## 📝 写在前面

恭喜！你现在拥有一个完整的"本周人生展览馆"应用。这个指南会在 5 分钟内让你跑起来。

---

## ⚡ 1 分钟准备

### 下载源代码
项目已在此目录：
```
/Users/bytedance/Desktop/coding/一周展厅
```

### 检查你有什么
```bash
ls -la
# 你会看到：
# - src/              (源代码)
# - dist/             (生产构建)
# - package.json
# - index.html
# - README.md
# - SUPABASE_SETUP.md
```

---

## 🔑 2 分钟配置 API Key

### 获取 Deepseek API Key
1. 访问 https://platform.deepseek.com
2. 登录或注册
3. 点击「API Keys」
4. 复制你的 API Key（格式：`sk-...`）

### 创建 .env.local 文件
```bash
cd "/Users/bytedance/Desktop/coding/一周展厅"

# 复制环境变量模板
cp .env.example .env.local

# 编辑 .env.local，将 YOUR_API_KEY 替换为你的真实 Key
# 或者使用编辑器打开：
# .env.local
```

内容应该像这样：
```
VITE_DEEPSEEK_API_KEY=sk-xxx...  # ← 填入你的 Deepseek API Key
VITE_SUPABASE_URL=https://gtvekjfwaizsnvntvoaf.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGc...
```

---

## 🏃 1 分钟启动开发服务器

### 安装依赖（如果还没装）
```bash
npm install
```

### 启动开发服务器
```bash
npm run dev
```

你会看到：
```
  VITE v4.5.14  ready in 123 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### 打开浏览器
自动打开 http://localhost:5173，或手动访问

---

## 🎨 1 分钟体验功能

### 首页
- 看到"本周人生展览馆"的介绍
- 点击"⚙️ 设置 API Key"确认已配置
- 点击"🎨 创建新展览"开始

### 创建展览
1. **输入事件**（3-5 个就够）
   - 例如："这周去了一场美术展览，看到...的作品"
   - 例如："周末拍了一组有意思的照片"
   - 例如："读完了一本很有意思的书"

2. **上传图片**（可选）
   - 为每个事件添加一张图片
   - 图片会被上传到 Supabase Storage

3. **点击"✨ 生成展览"**
   - 稍等 5-10 秒（调用 AI）
   - AI 自动生成展览标题和文案
   - 看到精美的展览页面

### 浏览展览
在展览页面：
- 使用**底部工具栏**切换排版样式：
  - ▦ 网格
  - ⇣ 时间线
  - ::: 杂志
  - ⬜ 画廊

### 编辑文案
- 点击任何卡片上的"✏️ 编辑"
- 修改 AI 生成的文案
- 保存或取消

### 分享展览
- 点击"📤 分享"
- 选择：
  - 复制展览链接
  - 分享到微博
  - 下载为图片

---

## 📱 关于手机访问

### 本地测试手机端
```bash
# 启动后，访问电脑 IP 地址
# 例如：http://192.168.1.100:5173
```

### 部署到互联网后
- 使用分享链接在任何设备访问
- 移动端体验完全一样

---

## 🔧 Supabase 配置（第一次必做）

### 为什么需要？
数据库用于保存你的展览，这样就可以分享链接给朋友看。

### 怎么做？
1. 打开 `SUPABASE_SETUP.md`
2. 按照步骤在 Supabase 控制台运行 SQL 脚本
3. 完成！

**预计时间**：3 分钟

---

## 💡 实用提示

### 最佳实践
- ✅ 写详细的事件描述 → AI 生成更好的文案
- ✅ 上传有质感的照片 → 展览看起来更专业
- ✅ 尝试不同的排版风格 → 找到最适合的一个
- ✅ 定期删除旧展览 → 保持简洁

### 常见问题

**Q: 生成失败，说 API Key 无效**
- 检查你的 API Key 是否正确
- 确保账户有余额（余额不足 0.05 元可能也不行）
- 用新的 API Key 试试

**Q: 图片上传失败**
- 检查 Supabase 的 `exhibitions` 存储桶是否创建
- 确保存储桶是"公开"的（Public bucket）

**Q: 无法保存展览**
- 检查 Supabase 的数据库表是否创建
- 查看浏览器控制台有没有错误信息

---

## 📚 下一步学习

### 了解更多
- 📖 `README.md` - 完整文档
- 💻 `PROJECT_SUMMARY.md` - 技术架构总结
- 🔧 `SUPABASE_SETUP.md` - Supabase 详细配置

### 修改和扩展
- 修改颜色方案 → `tailwind.config.ts`
- 自定义 AI 提示词 → `src/services/deepseekAPI.ts`
- 添加新的排版风格 → `src/components/layouts/`

---

## 🎊 现在开始吧！

```bash
# 一句命令启动开发服务器
npm run dev

# 在浏览器中输入：
# http://localhost:5173
```

**享受策展的乐趣！** 🎨✨

---

## 📞 遇到问题？

1. **查看浏览器控制台** - 通常有错误信息
2. **检查环境变量** - `.env.local` 是否正确
3. **查看文档** - `README.md` 或 `SUPABASE_SETUP.md`
4. **重新启动服务** - 按 `Ctrl+C` 再运行 `npm run dev`

---

**准备好了吗？现在就创建你的第一个周展览吧！** 🚀
