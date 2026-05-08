import { Difficulty, DIFFICULTY_CONFIGS } from '../types/game'

interface Props {
  onSelect: (d: Difficulty) => void
}

const icons: Record<Difficulty, string> = {
  easy: '🌱',
  medium: '🔥',
  hard: '💀',
}

export function DifficultySelect({ onSelect }: Props) {
  return (
    <div className="flex flex-col items-center gap-8">
      <div className="text-center">
        <h1 className="text-5xl font-extrabold text-white tracking-tight mb-2">
          Number Quest
        </h1>
        <p className="text-indigo-300 text-lg">Can you guess the secret number?</p>
      </div>

      <div className="flex flex-col gap-4 w-full max-w-sm">
        {(Object.keys(DIFFICULTY_CONFIGS) as Difficulty[]).map((diff) => {
          const cfg = DIFFICULTY_CONFIGS[diff]
          return (
            <button
              key={diff}
              onClick={() => onSelect(diff)}
              className="group flex items-center justify-between px-6 py-4 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-200 hover:scale-105 active:scale-95"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{icons[diff]}</span>
                <div className="text-left">
                  <p className="text-white font-bold text-lg">{cfg.label}</p>
                  <p className="text-indigo-300 text-sm">
                    1 – {cfg.max} &bull; {cfg.maxAttempts} attempts
                  </p>
                </div>
              </div>
              <span className="text-indigo-400 text-xl group-hover:translate-x-1 transition-transform">→</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
