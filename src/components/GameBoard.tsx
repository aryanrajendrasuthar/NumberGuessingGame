import { FormEvent } from 'react'
import { motion } from 'framer-motion'
import { DIFFICULTY_CONFIGS } from '../types/game'
import { useGame } from '../hooks/useGame'
import { TemperatureIndicator } from './TemperatureIndicator'

type GameHook = ReturnType<typeof useGame>

interface Props {
  state: GameHook['state']
  submitGuess: GameHook['submitGuess']
  setCurrentGuess: GameHook['setCurrentGuess']
  onReset: () => void
}

export function GameBoard({ state, submitGuess, setCurrentGuess, onReset }: Props) {
  const { difficulty, guesses, currentGuess, attemptsLeft, elapsedSeconds } = state

  if (!difficulty) return null

  const cfg = DIFFICULTY_CONFIGS[difficulty]
  const lastGuess = guesses[guesses.length - 1] ?? null
  const attemptsUsed = cfg.maxAttempts - attemptsLeft
  const progressPct = (attemptsUsed / cfg.maxAttempts) * 100

  const progressColor =
    progressPct > 70 ? '#FF1744' : progressPct > 40 ? '#FF9100' : '#7C3AED'

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    submitGuess()
  }

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${m}:${sec.toString().padStart(2, '0')}`
  }

  return (
    <div className="flex flex-col items-center gap-6 w-full">
      {/* Card */}
      <div className="w-full rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 flex flex-col gap-5">

        {/* Top bar */}
        <div className="flex justify-between items-center text-sm text-indigo-300">
          <button
            onClick={onReset}
            className="hover:text-white transition-colors flex items-center gap-1"
          >
            ← Mode
          </button>
          <span className="font-semibold tracking-wider text-white/70">
            {cfg.label.toUpperCase()} &nbsp;·&nbsp; 1–{cfg.max}
          </span>
          <motion.span
            key={elapsedSeconds}
            initial={{ scale: 1.2, color: '#A5B4FC' }}
            animate={{ scale: 1, color: '#818CF8' }}
            transition={{ duration: 0.3 }}
            className="font-mono font-bold"
          >
            ⏱ {formatTime(elapsedSeconds)}
          </motion.span>
        </div>

        {/* Temperature indicator */}
        <div className="flex justify-center min-h-[90px] items-center">
          <TemperatureIndicator lastGuess={lastGuess} />
          {!lastGuess && (
            <p className="text-indigo-300/60 text-sm">Make your first guess!</p>
          )}
        </div>

        {/* Attempts bar */}
        <div>
          <div className="flex justify-between text-xs text-indigo-300 mb-1.5">
            <span>{attemptsLeft} attempts left</span>
            <span>{attemptsUsed} / {cfg.maxAttempts} used</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              style={{ backgroundColor: progressColor }}
            />
          </div>
        </div>

        {/* Guess input */}
        <form onSubmit={handleSubmit} className="flex gap-3">
          <input
            type="number"
            min={cfg.min}
            max={cfg.max}
            value={currentGuess}
            onChange={(e) => setCurrentGuess(e.target.value)}
            placeholder={`${cfg.min} – ${cfg.max}`}
            className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3
              text-white text-center text-2xl font-bold placeholder-white/20
              focus:outline-none focus:border-indigo-400 focus:bg-white/15
              transition-all duration-200"
            autoFocus
          />
          <motion.button
            type="submit"
            disabled={!currentGuess}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500
              disabled:opacity-40 disabled:cursor-not-allowed
              rounded-xl text-white font-bold transition-colors"
          >
            Guess
          </motion.button>
        </form>
      </div>
    </div>
  )
}
