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
