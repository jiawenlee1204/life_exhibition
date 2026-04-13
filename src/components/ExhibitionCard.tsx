import { useState } from 'react'
import { motion } from 'framer-motion'
import type { ExhibitionItem } from '../types'

interface ExhibitionCardProps {
  item: ExhibitionItem
  index: number
  onUpdate?: (text: string) => void
  onShareItem?: () => void
}

export default function ExhibitionCard({
  item,
  index,
  onUpdate,
  onShareItem
}: ExhibitionCardProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(item.description)

  const handleSave = () => {
    if (onUpdate) {
      onUpdate(editText)
    }
    setIsEditing(false)
  }

  const containerVariants = {
    initial: { opacity: 0, y: 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { delay: index * 0.1 }
    }
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="initial"
      animate="animate"
      className="group"
    >
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="rounded-3xl overflow-hidden transition-all duration-300 bg-[#fbfaf7] border border-[#d8d3c8] shadow-sm"
      >
        {/* 图片部分 */}
        {item.image_url && (
          <div className="relative h-64 overflow-hidden bg-black/10">
            <motion.img
              src={item.image_url}
              alt={item.title}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.3 }}
            />
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-black/30 to-transparent" />
          </div>
        )}

        {/* 文字部分 */}
        <div className="p-6">
          <h3 className="text-3xl mb-3 text-[#1f1e1a]">
            {item.title}
          </h3>

          {isEditing ? (
            <div className="space-y-3">
              <textarea
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                className="w-full bg-white rounded-lg p-3 text-[#302f2c] resize-none focus:outline-none focus:ring-2 focus:ring-[#b89c92]/50 border border-[#ddd8cc]"
                rows={4}
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleSave}
                  className="flex-1 bg-[#18191c] text-white hover:opacity-90 rounded-lg py-2 font-semibold transition-colors cursor-pointer"
                >
                  保存
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditText(item.description)
                    setIsEditing(false)
                  }}
                  className="flex-1 bg-[#efebe3] hover:bg-[#e7e2d8] rounded-lg py-2 font-semibold transition-colors cursor-pointer"
                >
                  取消
                </button>
              </div>
            </div>
          ) : (
            <>
              <p className="text-[#6c695f] leading-relaxed mb-4 text-lg">
                {item.description}
              </p>
              <div className="flex items-center gap-2">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsEditing(true)}
                  className="text-sm px-3 py-1 rounded-lg bg-[#efebe3] hover:bg-[#e7e2d8] transition-colors cursor-pointer"
                >
                  ✏️ 编辑
                </motion.button>
                {onShareItem && (
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onShareItem}
                    className="text-sm px-3 py-1 rounded-lg bg-[#1a1b20] text-white hover:opacity-90 transition-colors cursor-pointer"
                  >
                    ↗ 分享此展品
                  </motion.button>
                )}
              </div>
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
