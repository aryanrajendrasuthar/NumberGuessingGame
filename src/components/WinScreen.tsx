import { Difficulty, DIFFICULTY_CONFIGS } from '../types/game'

interface Props {
  secret: number
  score: number
  difficulty: Difficulty
  attemptsUsed: number
  elapsedSeconds: number
  onPlayAgain: (d: Difficulty) => void
  onChangeMode: () => void
}

export function WinScreen({
  secret,
  score,
  difficulty,
  attemptsUsed,
  elapsedSeconds,
  onPlayAgain,
  onChangeMode,
}: Props) {
  const cfg = DIFFICULTY_CONFIGS[difficulty]

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${m}:${sec.toString().padStart(2, '0')}`
  }

  return (
    <div className="flex flex-col items-center gap-6 text-center max-w-sm w-full">
      <div className="text-6xl">🎉</div>
      <div>
        <h2 className="text-4xl font-extrabold text-white mb-1">You Won!</h2>
        <p className="text-indigo-300">
          The number was <span className="text-white font-bold">{secret}</span>
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 w-full">
        {[
          { label: 'Score', value: score.toLocaleString() },
          { label: 'Guesses', value: `${attemptsUsed}/${cfg.maxAttempts}` },
          { label: 'Time', value: formatTime(elapsedSeconds) },
        ].map(({ label, value }) => (
          <div
            key={label}
            className="bg-white/5 border border-white/10 rounded-2xl p-4"
          >
            <p className="text-3xl font-extrabold text-indigo-300">{value}</p>
            <p className="text-xs text-indigo-400 mt-1 uppercase tracking-wider">{label}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-3 w-full">
        <button
          onClick={onChangeMode}
          className="flex-1 py-3 rounded-xl border border-white/20 text-white hover:bg-white/10 transition-all font-semibold"
        >
          Change Mode
        </button>
        <button
          onClick={() => onPlayAgain(difficulty)}
          className="flex-1 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition-all hover:scale-105 active:scale-95"
        >
          Play Again
        </button>
      </div>
    </div>
  )
}

interface LoseProps {
  secret: number
  difficulty: Difficulty
  onPlayAgain: (d: Difficulty) => void
  onChangeMode: () => void
}

export function LoseScreen({ secret, difficulty, onPlayAgain, onChangeMode }: LoseProps) {
  return (
    <div className="flex flex-col items-center gap-6 text-center max-w-sm w-full">
      <div className="text-6xl">💔</div>
      <div>
        <h2 className="text-4xl font-extrabold text-white mb-1">Game Over</h2>
        <p className="text-indigo-300">
          The number was{' '}
          <span className="text-4xl font-extrabold text-indigo-300">{secret}</span>
        </p>
      </div>

      <div className="flex gap-3 w-full">
        <button
          onClick={onChangeMode}
          className="flex-1 py-3 rounded-xl border border-white/20 text-white hover:bg-white/10 transition-all font-semibold"
        >
          Change Mode
        </button>
        <button
          onClick={() => onPlayAgain(difficulty)}
          className="flex-1 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition-all hover:scale-105 active:scale-95"
        >
          Try Again
        </button>
      </div>
    </div>
  )
}
