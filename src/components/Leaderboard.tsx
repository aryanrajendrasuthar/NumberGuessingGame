import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Difficulty } from '../types/game'
import { getLeaderboard } from '../utils/leaderboard'

interface Props {
  onClose: () => void
}

const TABS: { key: Difficulty; label: string; icon: string }[] = [
  { key: 'easy',   label: 'Easy',   icon: '🌱' },
  { key: 'medium', label: 'Medium', icon: '🔥' },
  { key: 'hard',   label: 'Hard',   icon: '💀' },
]

const MEDALS = ['🥇', '🥈', '🥉']

const formatTime = (s: number) => {
  const m = Math.floor(s / 60)
  const sec = s % 60
  return `${m}:${sec.toString().padStart(2, '0')}`
}

const listVariants = {
  animate: { transition: { staggerChildren: 0.06 } },
}

const rowVariants = {
  initial: { opacity: 0, x: -16 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.3, ease: 'easeOut' } },
}

export function Leaderboard({ onClose }: Props) {
  const [tab, setTab] = useState<Difficulty>('easy')
  const entries = getLeaderboard(tab)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.35, ease: 'easeOut' } }}
      exit={{ opacity: 0, y: 10, scale: 0.97, transition: { duration: 0.2 } }}
      className="w-full flex flex-col gap-5"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-extrabold text-white">🏆 Leaderboard</h2>
        <button
          onClick={onClose}
          className="text-indigo-300 hover:text-white transition-colors text-sm"
        >
          ← Back
        </button>
      </div>

      {/* Difficulty tabs */}
      <div className="flex gap-2">
        {TABS.map(({ key, label, icon }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl
              text-sm font-semibold transition-all duration-200
              ${tab === key
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-white/5 border border-white/10 text-indigo-300 hover:bg-white/10'
              }`}
          >
            <span>{icon}</span>
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* Entries */}
      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          variants={listVariants}
          initial="initial"
          animate="animate"
          className="flex flex-col gap-2"
        >
          {entries.length === 0 ? (
            <motion.div
              variants={rowVariants}
              className="py-12 text-center text-indigo-300/50 text-sm"
            >
              No scores yet — be the first!
            </motion.div>
          ) : (
            entries.map((entry, i) => (
              <motion.div
                key={i}
                variants={rowVariants}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl border
                  ${i === 0
                    ? 'bg-indigo-600/20 border-indigo-500/40'
                    : 'bg-white/5 border-white/10'
                  }`}
              >
                {/* Rank */}
                <span className="w-7 text-center text-lg shrink-0">
                  {i < 3 ? MEDALS[i] : `#${i + 1}`}
                </span>

                {/* Name */}
                <span className="flex-1 text-white font-semibold truncate">
                  {entry.playerName || 'Anonymous'}
                </span>

                {/* Score */}
                <span className="text-indigo-300 font-bold text-sm">
                  {entry.score.toLocaleString()}
                </span>

                {/* Attempts */}
                <span className="text-white/40 text-xs w-10 text-right shrink-0">
                  {entry.attempts}g
                </span>

                {/* Time */}
                <span className="text-white/40 text-xs w-10 text-right shrink-0">
                  {formatTime(entry.time)}
                </span>
              </motion.div>
            ))
          )}
        </motion.div>
      </AnimatePresence>

      {entries.length > 0 && (
        <p className="text-center text-indigo-400/40 text-xs">
          Top {entries.length} of {TABS.find((t) => t.key === tab)?.label} mode
        </p>
      )}
    </motion.div>
  )
}
