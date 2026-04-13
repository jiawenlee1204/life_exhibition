import { motion } from 'framer-motion'
import ExhibitionGridLayout from './layouts/ExhibitionGridLayout'
import ExhibitionTimelineLayout from './layouts/ExhibitionTimelineLayout'
import ExhibitionMasonryLayout from './layouts/ExhibitionMasonryLayout'
import ExhibitionGalleryLayout from './layouts/ExhibitionGalleryLayout'
import ControlBar from './ControlBar'
import type { Exhibition } from '../types'

interface ExhibitionDisplayProps {
  exhibition: Exhibition
  onLayoutChange: (style: Exhibition['layout_style']) => void
  onItemUpdate: (itemId: string, text: string) => void
  onItemShare: (itemId: string) => void
  onShare: () => void
}

export default function ExhibitionDisplay({
  exhibition,
  onLayoutChange,
  onItemUpdate,
  onItemShare,
  onShare
}: ExhibitionDisplayProps) {
  const renderLayout = () => {
    switch (exhibition.layout_style) {
      case 'grid':
        return <ExhibitionGridLayout exhibition={exhibition} onItemUpdate={onItemUpdate} onItemShare={onItemShare} />
      case 'timeline':
        return <ExhibitionTimelineLayout exhibition={exhibition} onItemUpdate={onItemUpdate} onItemShare={onItemShare} />
      case 'masonry':
        return <ExhibitionMasonryLayout exhibition={exhibition} onItemUpdate={onItemUpdate} onItemShare={onItemShare} />
      case 'gallery':
        return <ExhibitionGalleryLayout exhibition={exhibition} onItemUpdate={onItemUpdate} onItemShare={onItemShare} />
      default:
        return <ExhibitionGridLayout exhibition={exhibition} onItemUpdate={onItemUpdate} onItemShare={onItemShare} />
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-[#f3f1eb] exhibition-paper text-[#1f1f1d]"
    >
      {/* 标题区域 */}
      <div className="pt-10 md:pt-14 pb-8 md:pb-10 px-4">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs uppercase tracking-[0.35em] text-[#837f74] mb-3">Weekly Personal Exhibition</p>
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-4xl md:text-6xl mb-2 md:mb-4 tracking-tight text-[#1e1d1a]"
          >
            {exhibition.title}
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-2xl text-[#6b685f] max-w-2xl"
          >
            {exhibition.exhibition_intro}
          </motion.p>
        </div>
      </div>

      {/* 内容区域 */}
      <div className="px-4 py-8 md:py-12">
        {renderLayout()}
      </div>

      {/* 控制栏 */}
      <ControlBar
        currentLayout={exhibition.layout_style}
        onLayoutChange={onLayoutChange}
        onShare={onShare}
      />
    </motion.div>
  )
}
