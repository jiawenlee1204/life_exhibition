import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

interface CreatePageProps {
  onShowSettings: () => void
}

export default function CreatePage({ onShowSettings }: CreatePageProps) {
  return (
    <div className="min-h-screen bg-[#f3f1eb] text-[#1e1d1a] px-5 pt-10 pb-8">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center justify-between mb-16">
          <p className="tracking-[0.25em] text-xs text-[#737067]">LIFE GALLERY</p>
          <button
            type="button"
            onClick={onShowSettings}
            className="h-14 w-14 rounded-full border border-[#d7d2c8] bg-[#efede7] text-xl hover:shadow-md transition"
          >
            ⚙︎
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h1 className="text-6xl md:text-8xl leading-[1.05] mb-8">
            本周<br />
            <span className="text-[#9a7066]">人生</span><br />
            展览馆
          </h1>
          <p className="max-w-xl text-2xl leading-relaxed text-[#6b685f]">
            将平凡的一周，策展为独一无二的私人艺术展。记录生活碎片，赋予时间仪式感。
          </p>
        </motion.div>

        <div className="space-y-4">
          <Link to="/create" className="block">
            <motion.div whileHover={{ y: -3 }} className="rounded-3xl bg-[#141518] text-white px-8 py-6 flex items-center justify-between shadow-lg">
              <span className="text-4xl">创建新展览</span>
              <span className="text-4xl">＋</span>
            </motion.div>
          </Link>
          <Link to="/history" className="block">
            <motion.div whileHover={{ y: -3 }} className="rounded-3xl border border-[#d6d1c6] bg-[#f9f8f5] px-8 py-6 flex items-center justify-between">
              <span className="text-4xl">历史展览</span>
              <span className="text-4xl">⟲</span>
            </motion.div>
          </Link>
        </div>
      </div>
    </div>
  )
}
