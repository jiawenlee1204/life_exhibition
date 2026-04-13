import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { saveApiKey, getApiKey } from '../services/deepseekAPI'

interface SettingsModalProps {
  onClose: () => void
  onSave: () => void
}

export default function SettingsModal({ onClose, onSave }: SettingsModalProps) {
  const [apiKey, setApiKey] = useState('')
  const [showKey, setShowKey] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const savedKey = getApiKey()
    if (savedKey) {
      setApiKey(savedKey)
    }
  }, [])

  const handleSave = () => {
    if (!apiKey.trim()) {
      setError('请输入 Deepseek API Key')
      return
    }
    setError(null)
    setIsSaving(true)
    setTimeout(() => {
      saveApiKey(apiKey)
      setIsSaving(false)
      setSaveSuccess(true)
      setTimeout(() => onSave(), 800)
    }, 500)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black/55 backdrop-blur-md flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-[#f7f5ef] rounded-3xl p-8 max-w-2xl w-full border border-[#cfc8bb] transition-all"
      >
        <h2 className="text-6xl mb-2 text-[#1f1e1a]">⚙ 设置 API Key</h2>
        <p className="text-2xl text-[#646055] mb-6">本应用需要 DeepSeek API Key 来为您生成展览标题和策展语。密钥仅保存在浏览器本地。</p>

        {saveSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-green-600/20 border border-green-600/50 text-green-300 rounded-lg p-3 mb-4 font-bold flex items-center gap-2"
          >
            ✓ 保存成功！
          </motion.div>
        )}

        {error && (
          <div className="bg-[#fff1f1] border border-[#e1b0b0] text-[#914d4d] rounded-lg p-3 mb-4 text-sm">
            {error}
          </div>
        )}

        <div className="mb-6">
          <label className="text-sm font-bold text-[#5f5a50] block mb-2">Deepseek API Key</label>
          <div className="relative">
            <input
              type={showKey ? 'text' : 'password'}
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-..."
              className="w-full bg-[#fdfcf9] rounded-2xl px-4 py-4 text-[#2b2926] placeholder-[#bcb5a9] focus:outline-none focus:ring-2 focus:ring-[#b89c92]/50 border border-[#ba9b8e] pr-12"
            />
            <button
              onClick={() => setShowKey(!showKey)}
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#7f655c]"
            >
              {showKey ? '👁️' : '👁️‍🗨️'}
            </button>
          </div>
          <p className="text-xs text-[#7a756b] mt-2">🔒 仅保存在本地浏览器，不会发送到服务器</p>
        </div>

        <div className="bg-[#f0ede6] border border-[#dad3c8] rounded-lg p-4 mb-6">
          <p className="text-[#5d594f] font-bold text-sm mb-2">📖 如何获取 API Key？</p>
          <ol className="text-[#6d695f] text-xs space-y-1 ml-4 list-decimal">
            <li>访问 <a href="https://platform.deepseek.com" target="_blank" rel="noopener noreferrer" className="text-[#7f655c] hover:underline">https://platform.deepseek.com</a></li>
            <li>注册并登录</li>
            <li>点击「API Keys」获取密钥</li>
          </ol>
        </div>

        <div className="flex gap-3">
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClose}
            className="flex-1 bg-[#efebe3] hover:bg-[#e7e2d8] rounded-xl py-3 font-bold transition-all cursor-pointer"
          >
            取消
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSave}
            disabled={isSaving}
            className="flex-1 bg-[#9b7165] text-white rounded-xl py-3 font-bold transition-all disabled:opacity-50 cursor-pointer"
          >
            {isSaving ? '保存中...' : '💾 保存'}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  )
}
