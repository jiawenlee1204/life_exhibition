import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useExhibition } from '../hooks/useExhibition'
import type { ExhibitionSummary } from '../types'

export default function HistoryPage() {
  const navigate = useNavigate()
  const { listExhibitions } = useExhibition()
  const [history, setHistory] = useState<ExhibitionSummary[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const run = async () => {
      try {
        setLoading(true)
        const data = await listExhibitions()
        setHistory(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : '加载历史展览失败')
      } finally {
        setLoading(false)
      }
    }
    run()
  }, [listExhibitions])

  return (
    <div className="min-h-screen bg-[#f3f1eb] text-[#1f1f1d] px-4 py-6 md:px-8">
      <div className="mx-auto max-w-4xl">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="mb-6 text-sm text-[#5f5c56] hover:text-[#1f1f1d]"
        >
          ← 返回首页
        </button>
        <h1 className="text-3xl md:text-4xl mb-2">历史展览</h1>
        <p className="text-[#6b685f] mb-8">你可以回看每一周被认真陈列的生活片段。</p>

        {loading && <div className="rounded-2xl border border-[#d8d3c8] bg-white/60 p-6">正在加载...</div>}
        {error && <div className="rounded-2xl border border-[#d89f9f] bg-[#fff1f1] p-6">{error}</div>}

        {!loading && !error && (
          <div className="space-y-4">
            <Link to="/exhibition/sample" className="block rounded-2xl border border-[#d8d3c8] bg-white/70 p-5 hover:shadow-md transition">
              <div className="text-sm text-[#7f7a70] mb-1">示例展览</div>
              <div className="text-xl">本周人生展览馆 · 样例馆</div>
            </Link>
            {history.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04 }}
              >
                <Link to={`/exhibition/${item.id}`} className="block rounded-2xl border border-[#d8d3c8] bg-white/75 p-5 hover:shadow-md transition">
                  <div className="text-sm text-[#7f7a70] mb-1">{item.created_at ? new Date(item.created_at).toLocaleDateString() : '未记录日期'}</div>
                  <div className="text-xl mb-1">{item.title}</div>
                  <div className="text-[#6b685f] line-clamp-2">{item.exhibition_intro || item.description}</div>
                </Link>
              </motion.div>
            ))}
            {history.length === 0 && (
              <div className="rounded-2xl border border-dashed border-[#c7c2b7] p-8 text-[#6b685f] text-center">
                还没有历史展览，先去创建你的第一场吧。
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
