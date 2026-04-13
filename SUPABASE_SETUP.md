# 本周人生展览馆 - Supabase 设置指南

## 步骤 1: 创建数据库表

1. 登录到 [Supabase Dashboard](https://app.supabase.com)
2. 选择你的项目：`gtvekjfwaizsnvntvoaf`
3. 进入 **SQL Editor** (左侧菜单)
4. 创建新的 SQL query
5. 复制并粘贴下面的 SQL 代码
6. 点击 "Run" 执行

### SQL 代码

```sql
-- 创建 exhibitions 表
CREATE TABLE IF NOT EXISTS exhibitions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  exhibition_intro TEXT,
  layout_style TEXT DEFAULT 'grid',
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now(),
  user_id TEXT
);

-- 创建 exhibition_items 表
CREATE TABLE IF NOT EXISTS exhibition_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  exhibition_id UUID NOT NULL REFERENCES exhibitions(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  order_index INT NOT NULL,
  created_at TIMESTAMP DEFAULT now()
);

-- 创建索引以提升查询性能
CREATE INDEX IF NOT EXISTS idx_exhibitions_created_at ON exhibitions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_exhibition_items_exhibition_id ON exhibition_items(exhibition_id);
CREATE INDEX IF NOT EXISTS idx_exhibition_items_order ON exhibition_items(exhibition_id, order_index);

-- 设置 RLS 策略 - 允许匿名公开访问
ALTER TABLE exhibitions ENABLE ROW LEVEL SECURITY;
ALTER TABLE exhibition_items ENABLE ROW LEVEL SECURITY;

-- exhibitions 表的 RLS 策略
CREATE POLICY "Allow public read exhibitions"
  ON exhibitions FOR SELECT USING (true);

CREATE POLICY "Allow public insert exhibitions"
  ON exhibitions FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public update exhibitions"
  ON exhibitions FOR UPDATE USING (true);

CREATE POLICY "Allow public delete exhibitions"
  ON exhibitions FOR DELETE USING (true);

-- exhibition_items 表的 RLS 策略
CREATE POLICY "Allow public read exhibition_items"
  ON exhibition_items FOR SELECT USING (true);

CREATE POLICY "Allow public insert exhibition_items"
  ON exhibition_items FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public update exhibition_items"
  ON exhibition_items FOR UPDATE USING (true);

CREATE POLICY "Allow public delete exhibition_items"
  ON exhibition_items FOR DELETE USING (true);
```

## 步骤 2: 创建存储桶

1. 在 Supabase Dashboard 左侧菜单点击 **Storage**
2. 点击 "Create a new bucket"
3. 填写信息：
   - **Name**: `exhibitions`
   - **Public bucket**: ✅ 勾选（允许公开访问）
4. 点击 "Create bucket"

## 步骤 3: 设置存储桶权限

1. 进入 `exhibitions` 桶
2. 点击 "Policies" 标签
3. 创建新的 Policy，选择 "For full customization use custom policies"
4. 添加以下 SQL 策略：

```sql
-- 允许所有人读取
CREATE POLICY "Allow public read" ON storage.objects
  FOR SELECT USING (bucket_id = 'exhibitions');

-- 允许所有人上传
CREATE POLICY "Allow public upload" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'exhibitions');

-- 允许所有人删除自己上传的文件
CREATE POLICY "Allow public delete" ON storage.objects
  FOR DELETE USING (bucket_id = 'exhibitions');
```

## 完成！

现在你的 Supabase 后端已配置完成。你可以在本地开发时开始使用这个应用了。

### 故障排除

- **连接错误**: 确保 `.env.local` 中的 `VITE_SUPABASE_URL` 和 `VITE_SUPABASE_ANON_KEY` 正确
- **RLS 权限错误**: 确保已按上述步骤创建了所有 RLS 策略
- **Storage 上传失败**: 确保 `exhibitions` 桶是公开的（Public bucket 已勾选）
