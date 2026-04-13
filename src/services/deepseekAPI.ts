import axios from 'axios'
import type { GeneratedContent } from '../types'

const DEEPSEEK_API_BASE = 'https://api.deepseek.com/chat/completions'

export async function generateExhibitionContent(
  events: string[],
  apiKey?: string
): Promise<GeneratedContent> {
  const key = apiKey || localStorage.getItem('deepseek_api_key')

  if (!key) {
    throw new Error('Please provide Deepseek API key in settings')
  }

  const prompt = `你是一位艺术策展人。用户分享了本周发生的几件生活小事，请你为这些生活片段进行艺术化的策展。

用户的事件描述：
${events.map((e, i) => `${i + 1}. ${e}`).join('\n')}

请生成一份包含以下内容的JSON响应（仅返回JSON，无其他文本）：
{
  "title": "展览标题（简洁、有意境）",
  "description": "展览引言（1-2句话，体现本周的主题）",
  "items": [
    {
      "title": "每个事件的艺术标题",
      "description": "策展文案（富有意境和美感，使用诗意的语言，150字以内）"
    }
  ],
  "layout_style": "在'grid'、'timeline'、'masonry'、'gallery'中选一个最合适的排版风格"
}

要求：
1. 文案要有美感和意境，让人感受到生活中的美好
2. 每个片段的标题要简洁有力
3. 不要解释，直接返回JSON
4. layout_style建议：如果事件多样，用grid；如果有时间顺序，用timeline；如果内容参差不齐，用masonry；如果想要美术馆感觉，用gallery`

  try {
    const response = await axios.post(
      DEEPSEEK_API_BASE,
      {
        model: 'deepseek-chat',
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 2000
      },
      {
        headers: {
          'Authorization': `Bearer ${key}`,
          'Content-Type': 'application/json'
        }
      }
    )

    const content = response.data.choices[0].message.content

    // 提取JSON（可能被```json ```包装）
    let jsonStr = content
    const jsonMatch = content.match(/```(?:json)?\s*([\s\S]*?)```/)
    if (jsonMatch) {
      jsonStr = jsonMatch[1].trim()
    }

    try {
      const generatedData = JSON.parse(jsonStr) as GeneratedContent
      const safeItems = Array.isArray(generatedData.items) ? generatedData.items : []
      const normalizedItems = events.map((event, index) => ({
        title: safeItems[index]?.title?.trim() || `片段 ${index + 1}`,
        description: safeItems[index]?.description?.trim() || event
      }))

      const safeLayout = ['grid', 'timeline', 'masonry', 'gallery'].includes(generatedData.layout_style)
        ? generatedData.layout_style
        : 'grid'

      return {
        title: generatedData.title?.trim() || '本周人生展览',
        description: generatedData.description?.trim() || '把这周值得纪念的瞬间，装进一场小小展览。',
        items: normalizedItems,
        layout_style: safeLayout
      }
    } catch (parseError) {
      console.error('JSON Parse Error:', parseError)
      console.error('Received content:', content)
      throw new Error(`Failed to parse API response as JSON: ${parseError instanceof Error ? parseError.message : 'Unknown error'}`)
    }
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 401) {
        throw new Error('Invalid Deepseek API key')
      }
      if (error.response?.status === 402) {
        throw new Error('Deepseek账户余额不足或额度已用尽，请前往 https://platform.deepseek.com 检查账户余额和充值')
      }
      if (error.response?.status === 429) {
        throw new Error('API请求过于频繁，请稍候后重试')
      }
      throw new Error(`API error: ${error.message}`)
    }
    throw error
  }
}

export function saveApiKey(key: string) {
  if (key) {
    localStorage.setItem('deepseek_api_key', key)
  }
}

export function getApiKey(): string | null {
  return localStorage.getItem('deepseek_api_key')
}

export function clearApiKey() {
  localStorage.removeItem('deepseek_api_key')
}
