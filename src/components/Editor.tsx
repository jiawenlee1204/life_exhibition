import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { generateExhibitionContent } from '../services/deepseekAPI'
import { useExhibition } from '../hooks/useExhibition'

export default function Editor() {
  const navigate = useNavigate()
  const { createExhibition } = useExhibition()
  const [events, setEvents] = useState<Array<{ id: string; text: string; date: string; image?: File }>>([
    { id: '1', text: '', date: new Date().toISOString().split('T')[0] }
  ])
  const currentWeek = useMemo(() => {
    const date = new Date()
    const firstDay = new Date(date.getFullYear(), 0, 1)
    const week = Math.ceil((((date.getTime() - firstDay.getTime()) / 86400000) + firstDay.getDay() + 1) / 7)
    return `${date.getFullYear()}年第${week}周`
  }, [])
  const [periodTitle, setPeriodTitle] = useState(currentWeek)
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  const addEvent = () => {
    setEvents([...events, { id: Date.now().toString(), text: '', date: new Date().toISOString().split('T')[0] }])
  }

  const removeEvent = (id: string) => {
    if (events.length > 1) {
      setEvents(events.filter(e => e.id !== id))
    }
  }

  const updateEvent = (id: string, text: string) => {
    setEvents(events.map(e => e.id === id ? { ...e, text } : e))
  }

  const handleImageChange = (id: string, file: File | null) => {
    setEvents(events.map(e => e.id === id ? { ...e, image: file || undefined } : e))
    if (file) {
      setNotice('图片已选择，生成后将自动上传到展览卡片')
    }
  }

  const handleGenerate = async () => {
    const validEvents = events.filter(e => e.text.trim())
    if (validEvents.length === 0) {
      setError('请至少输入一个事件')
      return
    }

    setIsGenerating(true)
    setError(null)

    try {
      const eventTexts = validEvents.map(e => `${e.date}：${e.text}`)
      const generatedContent = await generateExhibitionContent(eventTexts)
      const generatedItems = generatedContent.items.map((item, index) => ({
        ...item,
        imageFile: validEvents[index]?.image
      }))
      const tempExhibition = await createExhibition(
        `${periodTitle} · ${generatedContent.title}`,
        generatedContent.description || '',
        generatedItems,
        generatedContent.layout_style,
        generatedContent.description
      )

      navigate(`/exhibition/${tempExhibition.id}`)
    } catch (err) {
      console.error('Generate error:', err)
      setError(err instanceof Error ? err.message : `Error: ${JSON.stringify(err)}`)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#f3f1eb] text-[#1f1f1d]">
      <div className="h-16 border-b border-[#dfdad0] flex items-center justify-center relative">
        <button type="button" onClick={() => navigate('/')} className="absolute left-4 text-3xl text-[#45423c]">‹</button>
        <span className="text-xl">征集展品</span>
      </div>
      <div className="px-4 py-8 md:px-8">
        <div className="max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <h1 className="text-6xl mb-3">记录本周</h1>
            <p className="text-2xl text-[#6c695f]">写下3-5个小瞬间，AI将为您将其策展为一场私人展览。</p>
          </motion.div>

          <div className="mb-7">
            <label className="block text-xl font-medium mb-2">展览期数</label>
            <input
              value={periodTitle}
              onChange={(e) => setPeriodTitle(e.target.value)}
              className="w-full rounded-2xl border border-[#d8d3c8] bg-[#fbfaf7] px-5 py-4 text-4xl focus:outline-none focus:ring-2 focus:ring-[#a58b83]/40"
            />
          </div>

          {error && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="bg-[#fff1f1] border border-[#e2a7a7] rounded-xl p-4 mb-8 text-[#9b4e4e]">
              {error}
            </motion.div>
          )}

          {notice && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="bg-[#eef4fb] border border-[#b7c8dc] rounded-xl p-4 mb-8 text-[#50627b]">
              {notice}
            </motion.div>
          )}

          <div className="space-y-6 mb-8">
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#fbfaf7] rounded-3xl p-6 border border-[#d8d3c8] shadow-sm"
              >
                <div className="flex items-center justify-between mb-6">
                  <label className="text-lg font-medium text-[#6a655d]">
                    展品 {index + 1}
                  </label>
                  {events.length > 1 && (
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.2 }}
                      onClick={() => removeEvent(event.id)}
                      className="text-[#b17a75] hover:text-[#975d57] text-2xl cursor-pointer"
                    >
                      ✕
                    </motion.button>
                  )}
                </div>

                <label className="text-sm text-[#7b776d] block mb-2">发生了什么？</label>
                <textarea
                  value={event.text}
                  onChange={(e) => updateEvent(event.id, e.target.value)}
                  placeholder="例如：下班路上看到很美的晚霞..."
                  className="w-full bg-white rounded-2xl p-4 text-[#2a2927] placeholder-[#b9b4aa] resize-none focus:outline-none focus:ring-2 focus:ring-[#b89c92] mb-5 border border-[#e1ddd3] min-h-28"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input
                    type="date"
                    value={event.date}
                    onChange={(e) => setEvents(events.map(it => it.id === event.id ? { ...it, date: e.target.value } : it))}
                    className="rounded-2xl border border-dashed border-[#d8d3c8] bg-[#f7f5ef] px-4 py-3 text-[#57534b]"
                  />
                  <div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageChange(event.id, e.target.files?.[0] || null)}
                      className="hidden"
                      id={`image-${event.id}`}
                    />
                    <label htmlFor={`image-${event.id}`} className="block rounded-2xl border border-dashed border-[#d8d3c8] bg-[#f7f5ef] px-4 py-3 cursor-pointer text-[#6d685f] text-center">
                      {event.image ? `已选：${event.image.name}` : '添加照片(可选)'}
                    </label>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="space-y-3 mb-8">
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={addEvent}
              disabled={isGenerating}
              className="w-full bg-transparent hover:bg-[#f5f2eb] border-2 border-dashed border-[#d2cdc1] rounded-2xl py-4 text-3xl text-[#59564f] transition-all disabled:opacity-50 cursor-pointer"
            >
              + 添加事件
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full bg-[#111216] text-white rounded-2xl py-4 text-4xl transition-all disabled:opacity-50 cursor-pointer"
            >
              {isGenerating ? '生成中...' : '✣ 生成展览'}
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  )
}
