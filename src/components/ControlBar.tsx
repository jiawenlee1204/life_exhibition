import { motion } from 'framer-motion'
import type { Exhibition } from '../types'

interface ControlBarProps {
  currentLayout: Exhibition['layout_style']
  onLayoutChange: (style: Exhibition['layout_style']) => void
  onShare: () => void
}

const layouts = [
  { value: 'grid', label: '网格', icon: '▦' },
  { value: 'timeline', label: '时间线', icon: '⇣' },
  { value: 'masonry', label: '杂志', icon: ':::' },
  { value: 'gallery', label: '画廊', icon: '⬜' }
] as const

export default function ControlBar({ currentLayout, onLayoutChange, onShare }: ControlBarProps) {
  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-[#f3f1eb] via-[#f3f1eb]/95 to-transparent pt-6 md:pt-8 pb-6 md:pb-8 px-4"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 bg-[#f9f8f5]/95 backdrop-blur rounded-full px-4 md:px-6 py-3 md:py-4 mx-auto w-fit border border-[#d8d3c8] shadow-md">
          {layouts.map((layout) => (
            <motion.button
              key={layout.value}
              type="button"
              onClick={() => onLayoutChange(layout.value as Exhibition['layout_style'])}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className={`px-3 md:px-4 py-2 rounded-full font-semibold transition-all text-sm md:text-base cursor-pointer ${
                currentLayout === layout.value
                  ? 'bg-[#1a1b20] text-white'
                  : 'text-[#767269] hover:text-[#1a1b20]'
              }`}
            >
              <span className="mr-1 md:mr-2">{layout.icon}</span>
              <span className="hidden sm:inline">{layout.label}</span>
            </motion.button>
          ))}

          <div className="w-px h-6 md:h-8 bg-[#d4cfc4] mx-1 md:mx-2" />

          <motion.button
            type="button"
            onClick={onShare}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-3 md:px-4 py-2 rounded-full font-semibold text-[#8f6a61] hover:bg-[#efe8df] transition-all text-sm md:text-base cursor-pointer"
          >
            📤 <span className="hidden sm:inline">分享</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

