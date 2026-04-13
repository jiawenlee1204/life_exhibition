import { useState } from 'react'
import { motion } from 'framer-motion'

interface ShareModalProps {
  exhibitionUrl: string
  exhibitionTitle: string
  items: Array<{ id: string; title: string }>
  onClose: () => void
  onDownloadImage: () => Promise<void>
  onDownloadSingleItem: (itemId: string) => Promise<void>
}

export default function ShareModal({
  exhibitionUrl,
  exhibitionTitle,
  items,
  onClose,
  onDownloadImage,
  onDownloadSingleItem
}: ShareModalProps) {
  const [copied, setCopied] = useState(false)
  const [downloading, setDownloading] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [selectedItemId, setSelectedItemId] = useState<string>('')

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(exhibitionUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setMessage('复制失败，请手动复制链接')
    }
  }

  const handleDownload = async () => {
    setDownloading(true)
    try {
      await onDownloadImage()
    } catch (err) {
      console.error('Download error:', err)
      setMessage('下载失败，请重试')
    } finally {
      setDownloading(false)
    }
  }

  const handleDownloadSingle = async () => {
    if (!selectedItemId) {
      setMessage('请先选择要分享的展品')
      return
    }
    setDownloading(true)
    try {
      await onDownloadSingleItem(selectedItemId)
    } catch (err) {
      console.error('Single download error:', err)
      setMessage('单展品下载失败，请重试')
    } finally {
      setDownloading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-[#f9f7f1] rounded-3xl p-8 max-w-lg w-full border border-[#d8d3c8]"
      >
        <h2 className="text-4xl mb-1 text-[#1f1e1a]">分享展览</h2>
        <p className="text-[#6b665d] mb-5">{exhibitionTitle}</p>

        {message && (
          <div className="mb-4 rounded-lg border border-amber-300/60 bg-amber-100 px-3 py-2 text-sm text-amber-900">
            {message}
          </div>
        )}

        <div className="space-y-4 mb-6">
          {/* 分享链接 */}
          <div>
            <label className="block text-sm text-[#625f57] mb-2">展览链接</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={exhibitionUrl}
                readOnly
                className="flex-1 bg-white rounded-lg px-4 py-2 text-sm text-[#5f5c55] focus:outline-none border border-[#ddd8cc]"
              />
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCopyLink}
                className={`px-4 py-2 rounded-lg font-semibold transition-all cursor-pointer ${
                  copied
                    ? 'bg-green-600 text-white'
                    : 'bg-[#1a1b20] text-white hover:opacity-90'
                }`}
              >
                {copied ? '✓ 已复制' : '复制'}
              </motion.button>
            </div>
          </div>

          {/* 下载图片 */}
          <div>
            <label className="block text-sm text-[#625f57] mb-2">下载整馆长图海报</label>
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleDownload}
              disabled={downloading}
              className="w-full bg-[#1a1b20] text-white rounded-lg py-3 font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {downloading ? '下载中...' : '📥 下载整馆海报'}
            </motion.button>
            <p className="text-xs text-gray-400 mt-2">
              自动生成长图，完整覆盖当前展览内容
            </p>
          </div>

          <div>
            <label className="block text-sm text-[#625f57] mb-2">下载单个展品海报</label>
            <select
              value={selectedItemId}
              onChange={(e) => setSelectedItemId(e.target.value)}
              className="w-full mb-2 bg-white rounded-lg px-4 py-2 border border-[#ddd8cc]"
            >
              <option value="">请选择展品</option>
              {items.map((item) => (
                <option key={item.id} value={item.id}>{item.title}</option>
              ))}
            </select>
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleDownloadSingle}
              disabled={downloading}
              className="w-full bg-[#a27a6e] text-white rounded-lg py-3 font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {downloading ? '下载中...' : '🖼 下载单展品海报'}
            </motion.button>
            <p className="text-xs text-gray-400 mt-2">
              单独分享某一个展品的文案与图片
            </p>
          </div>
        </div>

        {/* 关闭按钮 */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onClose}
          className="w-full bg-[#efebe3] hover:bg-[#e7e2d8] rounded-lg py-2 font-semibold transition-colors cursor-pointer"
        >
          关闭
        </motion.button>
      </motion.div>
    </motion.div>
  )
}
