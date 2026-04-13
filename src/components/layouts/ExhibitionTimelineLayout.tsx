import { motion } from 'framer-motion'
import ExhibitionCard from '../ExhibitionCard'
import type { Exhibition } from '../../types'

interface ExhibitionTimelineLayoutProps {
  exhibition: Exhibition
  onItemUpdate: (itemId: string, text: string) => void
  onItemShare: (itemId: string) => void
}

export default function ExhibitionTimelineLayout({
  exhibition,
  onItemUpdate,
  onItemShare
}: ExhibitionTimelineLayoutProps) {
  return (
    <div className="max-w-4xl mx-auto pb-24 px-4">
      <div className="relative">
        {/* 中心线 - 在移动端隐藏 */}
        <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-px h-full bg-[#d5cfc3]" />

        {/* 时间线项目 */}
        <div className="space-y-8 md:space-y-12">
          {exhibition.items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.15, type: 'spring', stiffness: 100 }}
              className={`flex flex-col md:flex-row items-center gap-4 md:gap-0 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* 内容 - 移动端全宽，电脑端半宽 */}
              <div className="w-full md:w-1/2 px-0 md:px-6">
                <ExhibitionCard
                  item={item}
                  index={index}
                  onUpdate={(text) => onItemUpdate(item.id, text)}
                  onShareItem={() => onItemShare(item.id)}
                />
              </div>

              {/* 时间点 - 移动端在顶部 */}
              <motion.div
                whileHover={{ scale: 1.3 }}
                className="w-8 h-8 rounded-full bg-[#9a7066] border-4 border-[#f3f1eb] relative z-10 flex items-center justify-center flex-shrink-0"
              >
                <div className="w-3 h-3 rounded-full bg-white" />
              </motion.div>

              <div className="hidden md:block w-1/2" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
