import { useEffect, useRef, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import html2canvas from 'html2canvas'
import ExhibitionDisplay from '../components/ExhibitionDisplay'
import ShareModal from '../components/ShareModal'
import { useExhibition } from '../hooks/useExhibition'
import type { Exhibition } from '../types'

const sampleExhibition: Exhibition = {
  id: 'sample',
  title: '本周人生展览馆 · 样例馆',
  description: '一周生活切片的诗意拼贴',
  exhibition_intro: '把匆忙日常暂时放进柔光里，每个瞬间都值得被轻轻凝视。',
  layout_style: 'gallery',
  items: [
    { id: 'sample-1', title: '清晨第一束光', description: '在窗边喝完一杯微温的咖啡，城市才慢慢开始发声。', order_index: 0 },
    { id: 'sample-2', title: '通勤路上的风', description: '耳机里循环的旋律和树影一起摇晃，平凡日程忽然有了电影感。', order_index: 1 },
    { id: 'sample-3', title: '午后短暂停顿', description: '关掉消息提醒的十五分钟，像在密集节奏中找到一扇通往安静的门。', order_index: 2 },
    { id: 'sample-4', title: '夜色与归途', description: '路灯把影子拉得很长，晚风提醒我：今天也认真活过了。', order_index: 3 }
  ]
}

export default function ExhibitionPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { exhibition, loading, error, fetchExhibition, updateLayoutStyle, updateItem } = useExhibition()
  const exhibitionRef = useRef<HTMLDivElement>(null)
  const posterRef = useRef<HTMLDivElement>(null)
  const singlePosterRef = useRef<HTMLDivElement>(null)
  const [showShareModal, setShowShareModal] = useState(false)
  const [selectedItemId, setSelectedItemId] = useState<string>('')

  useEffect(() => {
    if (id && id !== 'sample') {
      fetchExhibition(id)
    }
  }, [id, fetchExhibition])

  const handleLayoutChange = (newStyle: 'grid' | 'timeline' | 'masonry' | 'gallery') => {
    if (id === 'sample') return
    if (exhibition && id && newStyle) {
      updateLayoutStyle(id, newStyle)
    }
  }

  const handleItemUpdate = (itemId: string, text: string) => {
    if (id === 'sample') return
    updateItem(itemId, { description: text })
  }

  const currentExhibition = id === 'sample' ? sampleExhibition : exhibition

  const downloadElementAsImage = async (element: HTMLElement, filename: string, backgroundColor = '#f3f1eb') => {
    const canvas = await html2canvas(element, {
      backgroundColor,
      scale: 2,
      allowTaint: true,
      useCORS: true,
      windowWidth: element.scrollWidth,
      windowHeight: element.scrollHeight
    })

    canvas.toBlob((blob) => {
      if (blob) {
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = filename
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        URL.revokeObjectURL(url)
      }
    })
  }

  const handleDownloadImage = async () => {
    if (!posterRef.current || !currentExhibition) return
    try {
      await downloadElementAsImage(posterRef.current, `${currentExhibition.title}-整馆海报.png`)
    } catch (err) {
      console.error('Download error:', err)
      throw err
    }
  }

  const handleDownloadSingleItem = async (itemId: string) => {
    if (!singlePosterRef.current || !currentExhibition) return
    const item = currentExhibition.items.find(it => it.id === itemId)
    if (!item) return
    setSelectedItemId(itemId)
    await new Promise(resolve => setTimeout(resolve, 80))
    await downloadElementAsImage(singlePosterRef.current, `${item.title}-展品海报.png`)
  }

  const handleShare = () => {
    setShowShareModal(true)
  }

  const handleItemShare = (itemId: string) => {
    setSelectedItemId(itemId)
    setShowShareModal(true)
  }

  if (loading && id !== 'sample') {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-12 h-12 border-4 border-accent-purple border-t-transparent rounded-full"
        />
      </div>
    )
  }

  if (error || !currentExhibition) {
    return (
      <div className="min-h-screen bg-[#f3f1eb] flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">找不到该展览</h1>
          <button
            onClick={() => navigate('/')}
            className="px-4 py-2 bg-[#1a1b20] text-white rounded-lg transition-colors"
          >
            返回首页
          </button>
        </div>
      </div>
    )
  }

  const exhibitionUrl = `${window.location.origin}/exhibition/${currentExhibition.id}`

  return (
    <div ref={exhibitionRef} className="bg-[#f3f1eb]">
      <div className="max-w-6xl mx-auto px-4 pt-6">
        <button type="button" onClick={() => navigate('/')} className="text-[#676359] hover:text-[#2b2a27]">
          ← 返回首页
        </button>
      </div>
      <ExhibitionDisplay
        exhibition={currentExhibition}
        onLayoutChange={handleLayoutChange}
        onItemUpdate={handleItemUpdate}
        onItemShare={handleItemShare}
        onShare={handleShare}
      />

      {showShareModal && (
        <ShareModal
          exhibitionUrl={exhibitionUrl}
          exhibitionTitle={currentExhibition.title}
          items={currentExhibition.items.map(item => ({ id: item.id, title: item.title }))}
          onClose={() => setShowShareModal(false)}
          onDownloadImage={handleDownloadImage}
          onDownloadSingleItem={handleDownloadSingleItem}
        />
      )}

      <div className="fixed -left-[99999px] -top-[99999px] pointer-events-none">
        <div ref={posterRef} className="w-[1100px] bg-[#f3f1eb] px-14 py-16 text-[#1f1f1d]">
          <p className="text-sm tracking-[0.3em] text-[#7d786f] mb-4">LIFE GALLERY POSTER</p>
          <h1 className="text-6xl mb-4">{currentExhibition.title}</h1>
          <p className="text-2xl text-[#6c695f] mb-10">{currentExhibition.exhibition_intro}</p>
          <div className="space-y-6">
            {currentExhibition.items.map((item, idx) => (
              <div key={item.id} className="rounded-3xl border border-[#d8d3c8] bg-[#fbfaf7] overflow-hidden">
                {item.image_url && <img src={item.image_url} alt={item.title} className="w-full h-[420px] object-cover" />}
                <div className="p-8">
                  <p className="text-sm text-[#7d786f] mb-2">#{idx + 1}</p>
                  <h3 className="text-4xl mb-3">{item.title}</h3>
                  <p className="text-xl text-[#666258] leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div ref={singlePosterRef} className="w-[900px] bg-[#f3f1eb] px-14 py-16 text-[#1f1f1d]">
          {(() => {
            const item = currentExhibition.items.find(it => it.id === selectedItemId) || currentExhibition.items[0]
            return (
              <div className="rounded-3xl border border-[#d8d3c8] bg-[#fbfaf7] overflow-hidden">
                {item?.image_url && <img src={item.image_url} alt={item.title} className="w-full h-[520px] object-cover" />}
                <div className="p-8">
                  <p className="text-sm tracking-[0.2em] text-[#7d786f] mb-2">EXHIBIT</p>
                  <h3 className="text-5xl mb-4">{item?.title}</h3>
                  <p className="text-2xl text-[#666258] leading-relaxed">{item?.description}</p>
                </div>
              </div>
            )
          })()}
        </div>
      </div>
    </div>
  )
}
