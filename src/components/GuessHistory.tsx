import { GuessEntry } from '../types/game'
import { getTemperatureColor } from '../utils/scoring'

interface Props {
  guesses: GuessEntry[]
}

export function GuessHistory({ guesses }: Props) {
  if (guesses.length === 0) return null

  return (
    <div className="w-full max-w-md">
      <p className="text-indigo-300 text-xs uppercase tracking-widest mb-3 text-center">
        Guess History
      </p>
      <div className="flex flex-col gap-2">
        {[...guesses].reverse().map((g, i) => (
          <div
            key={guesses.length - 1 - i}
            className="flex items-center gap-3 px-4 py-2 rounded-xl bg-white/5 border border-white/10"
          >
            <span className="text-indigo-400 text-xs w-5 text-right">
              #{guesses.length - i}
            </span>
            <span className="text-white font-bold text-lg flex-1 text-center">
              {g.value}
            </span>
            <span
              className="text-sm font-semibold"
              style={{ color: getTemperatureColor(g.proximity) }}
            >
              {g.hint === 'too-high' ? '↓ Too High' : '↑ Too Low'}
            </span>
            {/* proximity bar */}
            <div className="w-16 h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${g.proximity * 100}%`,
                  backgroundColor: getTemperatureColor(g.proximity),
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
