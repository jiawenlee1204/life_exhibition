import { motion } from 'framer-motion'
import ExhibitionCard from '../ExhibitionCard'
import type { Exhibition } from '../../types'

interface ExhibitionGalleryLayoutProps {
  exhibition: Exhibition
  onItemUpdate: (itemId: string, text: string) => void
  onItemShare: (itemId: string) => void
}

export default function ExhibitionGalleryLayout({
  exhibition,
  onItemUpdate,
  onItemShare
}: ExhibitionGalleryLayoutProps) {
  return (
    <div className="max-w-6xl mx-auto pb-24 px-4">
      {/* 画廊背景 */}
      <div className="bg-[#ebe7de] rounded-2xl md:rounded-3xl p-4 md:p-8 lg:p-16 border border-[#d8d3c8]">
        {/* 桌面版本：2列 */}
        <div className="hidden md:grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12">
          {exhibition.items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, rotate: -5 }}
              animate={{ opacity: 1, rotate: 0 }}
              transition={{ delay: index * 0.15 }}
              className="relative group"
            >
              {/* 白色边框效果 */}
              <div className="absolute -inset-2 bg-[#c9c2b3]/30 rounded-lg blur-xl transition-all duration-300" />

              {/* 画框 */}
              <div
                className="relative rounded-lg overflow-hidden border-8 border-white shadow-2xl"
                style={{
                  borderColor: '#ffffff',
                  boxShadow: '0 20px 60px rgba(0, 0, 0, 0.8)'
                }}
              >
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                >
                  <ExhibitionCard
                    item={item}
                    index={index}
                    onUpdate={(text) => onItemUpdate(item.id, text)}
                    onShareItem={() => onItemShare(item.id)}
                  />
                </motion.div>
              </div>

              {/* 画廊标签 */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 + 0.2 }}
                className="mt-4 text-center"
              >
                <p className="text-sm text-[#7d786f]">#{index + 1}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* 手机版本：单列 */}
        <div className="md:hidden space-y-6">
          {exhibition.items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.12 }}
              className="relative group"
            >
              {/* 画框 */}
              <div
                className="relative rounded-xl overflow-hidden border-4 md:border-8 border-white shadow-xl"
                style={{
                  borderColor: '#ffffff',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.6)'
                }}
              >
                <ExhibitionCard
                  item={item}
                  index={index}
                  onUpdate={(text) => onItemUpdate(item.id, text)}
                  onShareItem={() => onItemShare(item.id)}
                />
              </div>

              {/* 画廊标签 */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.12 + 0.1 }}
                className="mt-3 text-center"
              >
                <p className="text-sm text-[#7d786f]">#{index + 1}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
