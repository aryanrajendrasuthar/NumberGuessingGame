import { motion } from 'framer-motion'
import { Difficulty, DIFFICULTY_CONFIGS } from '../types/game'

interface Props {
  onSelect: (d: Difficulty) => void
}

const difficulties: { key: Difficulty; icon: string; gradient: string }[] = [
  { key: 'easy',   icon: '🌱', gradient: 'from-emerald-500/20 to-emerald-600/10' },
  { key: 'medium', icon: '🔥', gradient: 'from-orange-500/20 to-orange-600/10' },
  { key: 'hard',   icon: '💀', gradient: 'from-red-500/20 to-red-600/10' },
]

const containerVariants = {
  animate: { transition: { staggerChildren: 0.1 } },
}

const itemVariants = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.35, ease: 'easeOut' } },
}

export function DifficultySelect({ onSelect }: Props) {
  return (
    <motion.div
      className="flex flex-col items-center gap-8"
      variants={containerVariants}
      initial="initial"
      animate="animate"
    >
      {/* Title */}
      <motion.div className="text-center" variants={itemVariants}>
        <h1 className="text-5xl font-extrabold text-white tracking-tight mb-2">
          Number Quest
        </h1>
        <p className="text-indigo-300 text-lg">Can you guess the secret number?</p>
      </motion.div>

      {/* Difficulty cards */}
      <div className="flex flex-col gap-4 w-full">
        {difficulties.map(({ key, icon, gradient }) => {
          const cfg = DIFFICULTY_CONFIGS[key]
          return (
            <motion.button
              key={key}
              variants={itemVariants}
              whileHover={{ scale: 1.03, x: 4 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelect(key)}
              className={`group flex items-center justify-between px-6 py-4 rounded-2xl
                border border-white/10 bg-gradient-to-r ${gradient} backdrop-blur-sm
                hover:border-white/20 transition-colors duration-200`}
            >
              <div className="flex items-center gap-4">
                <span className="text-3xl">{icon}</span>
                <div className="text-left">
                  <p className="text-white font-bold text-xl">{cfg.label}</p>
                  <p className="text-indigo-300 text-sm">
                    1 – {cfg.max} &nbsp;·&nbsp; {cfg.maxAttempts} attempts
                  </p>
                </div>
              </div>
              <motion.span
                className="text-indigo-400 text-xl"
                animate={{ x: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
              >
                →
              </motion.span>
            </motion.button>
          )
        })}
      </div>
    </motion.div>
  )
}
