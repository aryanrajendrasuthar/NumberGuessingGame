import { motion, AnimatePresence } from 'framer-motion'
import { GuessEntry } from '../types/game'
import { getTemperatureColor } from '../utils/scoring'

interface Props {
  guesses: GuessEntry[]
}

export function GuessHistory({ guesses }: Props) {
  if (guesses.length === 0) return null

  return (
    <div className="w-full">
      <p className="text-indigo-300/60 text-xs uppercase tracking-widest mb-3 text-center">
        Guess History
      </p>
      <div className="flex flex-col gap-2">
        <AnimatePresence initial={false}>
          {[...guesses].reverse().map((g, reversedIndex) => {
            const originalIndex = guesses.length - 1 - reversedIndex
            const color = getTemperatureColor(g.proximity)
            return (
              <motion.div
                key={originalIndex}
                initial={{ opacity: 0, x: -20, height: 0 }}
                animate={{ opacity: 1, x: 0, height: 'auto' }}
                exit={{ opacity: 0, x: 20, height: 0 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="flex items-center gap-3 px-4 py-2.5 rounded-xl
                  bg-white/5 border border-white/10 overflow-hidden"
              >
                {/* Index */}
                <span className="text-indigo-400/60 text-xs w-5 text-right shrink-0">
                  #{originalIndex + 1}
                </span>

                {/* Direction arrow */}
                <motion.span
                  animate={{ y: [0, g.hint === 'too-high' ? -3 : 3, 0] }}
                  transition={{ repeat: reversedIndex === 0 ? Infinity : 0, duration: 1 }}
                  className="text-sm font-bold shrink-0"
                  style={{ color }}
                >
                  {g.hint === 'too-high' ? '↓' : '↑'}
                </motion.span>

                {/* Value */}
                <span className="text-white font-bold text-lg flex-1 text-center">
                  {g.value}
                </span>

                {/* Label */}
                <span className="text-xs font-semibold shrink-0" style={{ color }}>
                  {g.hint === 'too-high' ? 'Too High' : 'Too Low'}
                </span>

                {/* Proximity bar */}
                <div className="w-14 h-1.5 bg-white/10 rounded-full overflow-hidden shrink-0">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${g.proximity * 100}%` }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: color }}
                  />
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </div>
  )
}
