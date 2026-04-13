import { motion } from 'framer-motion'
import ExhibitionCard from '../ExhibitionCard'
import type { Exhibition } from '../../types'

interface ExhibitionGridLayoutProps {
  exhibition: Exhibition
  onItemUpdate: (itemId: string, text: string) => void
  onItemShare: (itemId: string) => void
}

export default function ExhibitionGridLayout({
  exhibition,
  onItemUpdate,
  onItemShare
}: ExhibitionGridLayoutProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15,
      },
    },
  }

  return (
    <motion.div
      className="max-w-6xl mx-auto pb-24 px-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {exhibition.items.map((item, index) => (
          <motion.div
            key={item.id}
            variants={itemVariants}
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
