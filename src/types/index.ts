// 展览项目类型
export interface ExhibitionItem {
  id: string;
  title: string;
  description: string;
  image_url?: string;
  order_index: number;
  created_at?: string;
}

// 展览类型
export interface Exhibition {
  id: string;
  title: string;
  description: string;
  created_at?: string;
  updated_at?: string;
  layout_style: 'grid' | 'timeline' | 'masonry' | 'gallery';
  items: ExhibitionItem[];
  exhibition_intro?: string; // 展览引言
}

export interface ExhibitionSummary {
  id: string;
  title: string;
  description: string;
  exhibition_intro?: string;
  layout_style: 'grid' | 'timeline' | 'masonry' | 'gallery';
  created_at?: string;
  updated_at?: string;
}

// AI生成的内容类型
export interface GeneratedContent {
  title: string;
  description: string;
  items: Array<{
    title: string;
    description: string;
  }>;
  layout_style: 'grid' | 'timeline' | 'masonry' | 'gallery';
}

// 用户输入的原始数据
export interface UserInput {
  events: Array<{
    text: string;
    image?: File;
  }>;
}
