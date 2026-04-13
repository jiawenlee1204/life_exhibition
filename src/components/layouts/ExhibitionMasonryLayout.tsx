import { motion } from 'framer-motion'
import ExhibitionCard from '../ExhibitionCard'
import type { Exhibition } from '../../types'

interface ExhibitionMasonryLayoutProps {
  exhibition: Exhibition
  onItemUpdate: (itemId: string, text: string) => void
  onItemShare: (itemId: string) => void
}

export default function ExhibitionMasonryLayout({
  exhibition,
  onItemUpdate,
  onItemShare
}: ExhibitionMasonryLayoutProps) {
  // 移动端：1列，平板：2列，桌面：3列
  const columns = {
    sm: 1,
    md: 2,
    lg: 3
  }

  const arrangement = exhibition.items.map((_, i) => ({
    colSpan: i % 5 === 0 || i % 5 === 4 ? 2 : 1,
    rowSpan: i % 7 === 0 ? 2 : 1
  }))

  return (
    <motion.div
      className="max-w-6xl mx-auto pb-24 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* 桌面版本 */}
      <div
        className="hidden lg:grid gap-6"
        style={{
          gridTemplateColumns: `repeat(${columns.lg}, 1fr)`,
          gridAutoRows: 'auto'
        }}
      >
        {exhibition.items.map((item, index) => {
          const span = arrangement[index]
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              style={{
                gridColumn: `span ${span.colSpan}`,
                gridRow: `span ${span.rowSpan}`
              }}
              className="h-full"
            >
              <ExhibitionCard
                item={item}
                index={index}
                onUpdate={(text) => onItemUpdate(item.id, text)}
                onShareItem={() => onItemShare(item.id)}
              />
            </motion.div>
          )
        })}
      </div>

      {/* 平板版本 */}
      <div
        className="hidden md:grid lg:hidden gap-6"
        style={{
          gridTemplateColumns: `repeat(${columns.md}, 1fr)`,
          gridAutoRows: 'auto'
        }}
      >
        {exhibition.items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.08 }}
            className="h-full"
          >
            <ExhibitionCard
              item={item}
              index={index}
              onUpdate={(text) => onItemUpdate(item.id, text)}
              onShareItem={() => onItemShare(item.id)}
            />
          </motion.div>
        ))}
      </div>

      {/* 手机版本 */}
      <div className="md:hidden space-y-6">
        {exhibition.items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <ExhibitionCard
              item={item}
              index={index}
              onUpdate={(text) => onItemUpdate(item.id, text)}
              onShareItem={() => onItemShare(item.id)}
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
