import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Difficulty, DIFFICULTY_CONFIGS } from '../types/game'

interface WinProps {
  secret: number
  score: number
  difficulty: Difficulty
  attemptsUsed: number
  elapsedSeconds: number
  scoreSaved: boolean
  onSaveScore: () => void
  onPlayAgain: (d: Difficulty) => void
  onChangeMode: () => void
  onViewLeaderboard: () => void
}

function useCountUp(target: number, duration = 1200) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    let start: number | null = null
    const step = (timestamp: number) => {
      if (!start) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      setValue(Math.floor(progress * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [target, duration])
  return value
}

const containerVariants = {
  animate: { transition: { staggerChildren: 0.1 } },
}

const itemVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
}

export function WinScreen({
  secret,
  score,
  difficulty,
  attemptsUsed,
  elapsedSeconds,
  scoreSaved,
  onSaveScore,
  onPlayAgain,
  onChangeMode,
  onViewLeaderboard,
}: WinProps) {
  const cfg = DIFFICULTY_CONFIGS[difficulty]
  const animatedScore = useCountUp(score)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${m}:${sec.toString().padStart(2, '0')}`
  }

  // Canvas confetti burst
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    const colors = ['#818CF8', '#C084FC', '#F472B6', '#34D399', '#FBBF24', '#60A5FA']
    const particles = Array.from({ length: 120 }, () => ({
      x: canvas.width / 2,
      y: canvas.height * 0.25,
      vx: (Math.random() - 0.5) * 14,
      vy: (Math.random() - 0.8) * 12,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 6 + 3,
      life: 1,
    }))

    let animId: number
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.28
        p.life -= 0.014
        ctx.globalAlpha = Math.max(0, p.life)
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
      })
      if (particles.some((p) => p.life > 0)) animId = requestAnimationFrame(draw)
    }
    animId = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(animId)
  }, [])

  return (
    <div className="relative w-full">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      <motion.div
        className="relative flex flex-col items-center gap-6 text-center"
        variants={containerVariants}
        initial="initial"
        animate="animate"
      >
        {/* Trophy */}
        <motion.div
          variants={itemVariants}
          animate={{ rotate: [0, -10, 10, -10, 10, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-7xl"
        >
          🏆
        </motion.div>

        {/* Title */}
        <motion.div variants={itemVariants}>
          <h2 className="text-4xl font-extrabold text-white mb-1">You Won!</h2>
          <p className="text-indigo-300">
            The number was{' '}
            <motion.span
              className="text-white font-extrabold text-2xl"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 400, delay: 0.3 }}
            >
              {secret}
            </motion.span>
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div variants={itemVariants} className="grid grid-cols-3 gap-3 w-full">
          {[
            { label: 'Score', value: animatedScore.toLocaleString() },
            { label: 'Guesses', value: `${attemptsUsed}/${cfg.maxAttempts}` },
            { label: 'Time', value: formatTime(elapsedSeconds) },
          ].map(({ label, value }) => (
            <div
              key={label}
              className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col items-center gap-1"
            >
              <p className="text-2xl font-extrabold text-indigo-300">{value}</p>
              <p className="text-xs text-indigo-400 uppercase tracking-wider">{label}</p>
            </div>
          ))}
        </motion.div>

        {/* Save score / leaderboard */}
        <motion.div variants={itemVariants} className="w-full">
          {!scoreSaved ? (
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onSaveScore}
              className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400
                text-white font-bold transition-colors mb-3 flex items-center justify-center gap-2"
            >
              ⭐ Save Score to Leaderboard
            </motion.button>
          ) : (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onViewLeaderboard}
              className="w-full py-3 rounded-xl bg-amber-500/20 border border-amber-500/40
                text-amber-300 font-bold transition-colors mb-3 flex items-center justify-center gap-2"
            >
              🏆 View Leaderboard
            </motion.button>
          )}
        </motion.div>

        {/* Play again / change mode */}
        <motion.div variants={itemVariants} className="flex gap-3 w-full">
          <motion.button
            onClick={onChangeMode}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex-1 py-3 rounded-xl border border-white/20 text-white
              hover:bg-white/10 transition-colors font-semibold"
          >
            Change Mode
          </motion.button>
          <motion.button
            onClick={() => onPlayAgain(difficulty)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex-1 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500
              text-white font-bold transition-colors"
          >
            Play Again
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  )
}

/* ─── Lose Screen ─────────────────────────────────────────── */

interface LoseProps {
  secret: number
  difficulty: Difficulty
  onPlayAgain: (d: Difficulty) => void
  onChangeMode: () => void
}

export function LoseScreen({ secret, difficulty, onPlayAgain, onChangeMode }: LoseProps) {
  return (
    <motion.div
      className="flex flex-col items-center gap-6 text-center w-full"
      variants={containerVariants}
      initial="initial"
      animate="animate"
    >
      <motion.div
        variants={itemVariants}
        animate={{ y: [0, -8, 0] }}
        transition={{ repeat: 2, duration: 0.4, delay: 0.2 }}
        className="text-7xl"
      >
        💔
      </motion.div>

      <motion.div variants={itemVariants}>
        <h2 className="text-4xl font-extrabold text-white mb-2">Game Over</h2>
        <p className="text-indigo-300 text-lg">The number was</p>
        <motion.p
          className="text-6xl font-extrabold text-white mt-2"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, delay: 0.4 }}
        >
          {secret}
        </motion.p>
      </motion.div>

      <motion.div variants={itemVariants} className="flex gap-3 w-full">
        <motion.button
          onClick={onChangeMode}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="flex-1 py-3 rounded-xl border border-white/20 text-white
            hover:bg-white/10 transition-colors font-semibold"
        >
          Change Mode
        </motion.button>
        <motion.button
          onClick={() => onPlayAgain(difficulty)}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="flex-1 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500
            text-white font-bold transition-colors"
        >
          Try Again
        </motion.button>
      </motion.div>
    </motion.div>
  )
}
