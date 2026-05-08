import { FormEvent } from 'react'
import { DIFFICULTY_CONFIGS } from '../types/game'
import { useGame } from '../hooks/useGame'
import { getHintTemperature, getTemperatureColor } from '../utils/scoring'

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
  const lastGuess = guesses[guesses.length - 1]
  const proximity = lastGuess?.proximity ?? 0
  const hintTemp = lastGuess ? getHintTemperature(proximity) : null
  const hintColor = lastGuess ? getTemperatureColor(proximity) : '#A5B4FC'

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    submitGuess()
  }

  const attemptsUsed = cfg.maxAttempts - attemptsLeft
  const progressPct = (attemptsUsed / cfg.maxAttempts) * 100

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${m}:${sec.toString().padStart(2, '0')}`
  }

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-md">
      {/* Header */}
      <div className="flex justify-between items-center w-full text-sm text-indigo-300">
        <button onClick={onReset} className="hover:text-white transition-colors">
          ← Change Difficulty
        </button>
        <span>⏱ {formatTime(elapsedSeconds)}</span>
      </div>

      {/* Range info */}
      <div className="text-center">
        <p className="text-indigo-300 text-sm uppercase tracking-widest mb-1">
          {cfg.label} Mode
        </p>
        <p className="text-white/60 text-sm">
          Guess a number between <span className="text-white font-bold">1</span> and{' '}
          <span className="text-white font-bold">{cfg.max}</span>
        </p>
      </div>

      {/* Hint temperature */}
      {hintTemp && (
        <div
          className="text-2xl font-bold transition-all duration-500"
          style={{ color: hintColor }}
        >
          {lastGuess.hint === 'too-high' ? '↓ Too High! ' : '↑ Too Low! '}
          {hintTemp}
        </div>
      )}

      {/* Attempts progress bar */}
      <div className="w-full">
        <div className="flex justify-between text-xs text-indigo-300 mb-1">
          <span>{attemptsLeft} attempts left</span>
          <span>{attemptsUsed} used</span>
        </div>
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${progressPct}%`,
              background: progressPct > 70 ? '#FF1744' : progressPct > 40 ? '#FF9100' : '#7C3AED',
            }}
          />
        </div>
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="flex gap-3 w-full">
        <input
          type="number"
          min={cfg.min}
          max={cfg.max}
          value={currentGuess}
          onChange={(e) => setCurrentGuess(e.target.value)}
          placeholder={`${cfg.min} – ${cfg.max}`}
          className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-center text-xl font-bold placeholder-white/30 focus:outline-none focus:border-indigo-400 transition-colors"
          autoFocus
        />
        <button
          type="submit"
          disabled={!currentGuess}
          className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed rounded-xl text-white font-bold transition-all hover:scale-105 active:scale-95"
        >
          Guess
        </button>
      </form>
    </div>
  )
}
