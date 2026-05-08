import { FormEvent, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Props {
  initialName: string
  score: number
  isHighScore: boolean
  onSave: (name: string) => void
  onSkip: () => void
}

export function SaveScoreModal({ initialName, score, isHighScore, onSave, onSkip }: Props) {
  const [name, setName] = useState(initialName)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    onSave(name.trim() || 'Anonymous')
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center px-4"
      >
        <motion.div
          initial={{ scale: 0.85, y: 24, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1, transition: { type: 'spring', stiffness: 300, damping: 22 } }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-[#1E1B4B] border border-white/15 rounded-3xl p-8 w-full max-w-sm
            shadow-2xl shadow-black/50 flex flex-col gap-6 text-center"
        >
          {isHighScore && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 400, delay: 0.2 }}
              className="text-4xl"
            >
              ⭐
            </motion.div>
          )}

          <div>
            <h3 className="text-2xl font-extrabold text-white mb-1">
              {isHighScore ? 'New High Score!' : 'Save Your Score'}
            </h3>
            <p className="text-indigo-300 text-sm">
              Score: <span className="text-white font-bold">{score.toLocaleString()}</span>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              maxLength={20}
              className="bg-white/10 border border-white/20 rounded-xl px-4 py-3
                text-white text-center font-semibold placeholder-white/30
                focus:outline-none focus:border-indigo-400 transition-colors"
              autoFocus
            />
            <div className="flex gap-3">
              <button
                type="button"
                onClick={onSkip}
                className="flex-1 py-2.5 rounded-xl border border-white/20 text-indigo-300
                  hover:bg-white/5 transition-colors text-sm font-semibold"
              >
                Skip
              </button>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500
                  text-white font-bold transition-colors"
              >
                Save
              </motion.button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
