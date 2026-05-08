import { motion, AnimatePresence } from 'framer-motion'
import { GuessEntry } from '../types/game'
import { getHintTemperature, getTemperatureColor } from '../utils/scoring'

interface Props {
  lastGuess: GuessEntry | null
}

export function TemperatureIndicator({ lastGuess }: Props) {
  return (
    <AnimatePresence mode="wait">
      {lastGuess && (
        <motion.div
          key={lastGuess.value}
          initial={{ opacity: 0, scale: 0.6, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: -10 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          className="flex flex-col items-center gap-2"
        >
          {/* Direction arrow */}
          <motion.div
            initial={{ y: lastGuess.hint === 'too-high' ? -10 : 10 }}
            animate={{ y: [0, lastGuess.hint === 'too-high' ? -6 : 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
            className="text-4xl"
            style={{ color: getTemperatureColor(lastGuess.proximity) }}
          >
            {lastGuess.hint === 'too-high' ? '↓' : '↑'}
          </motion.div>

          {/* Direction label */}
          <div className="flex items-center gap-2">
            <motion.span
              className="font-bold text-xl"
              style={{ color: getTemperatureColor(lastGuess.proximity) }}
            >
              {lastGuess.hint === 'too-high' ? 'Too High!' : 'Too Low!'}
            </motion.span>
          </div>

          {/* Temperature badge */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.1, duration: 0.3 }}
            className="px-4 py-1 rounded-full text-sm font-semibold border"
            style={{
              color: getTemperatureColor(lastGuess.proximity),
              borderColor: getTemperatureColor(lastGuess.proximity) + '60',
              backgroundColor: getTemperatureColor(lastGuess.proximity) + '18',
            }}
          >
            {getHintTemperature(lastGuess.proximity)}
          </motion.div>

          {/* Proximity bar */}
          <div className="w-48 h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${lastGuess.proximity * 100}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="h-full rounded-full"
              style={{ backgroundColor: getTemperatureColor(lastGuess.proximity) }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
