import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useGame } from './hooks/useGame'
import { DifficultySelect } from './components/DifficultySelect'
import { GameBoard } from './components/GameBoard'
import { GuessHistory } from './components/GuessHistory'
import { WinScreen, LoseScreen } from './components/WinScreen'
import { Leaderboard } from './components/Leaderboard'
import { SaveScoreModal } from './components/SaveScoreModal'
import { Difficulty, DIFFICULTY_CONFIGS } from './types/game'
import {
  isHighScore,
  saveScore,
  getSavedPlayerName,
  savePlayerName,
} from './utils/leaderboard'

type View = 'menu' | 'game' | 'leaderboard'

const pageVariants = {
  initial: { opacity: 0, y: 24, scale: 0.97 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: 'easeOut' } },
  exit:    { opacity: 0, y: -16, scale: 0.97, transition: { duration: 0.25, ease: 'easeIn' } },
}

export default function App() {
  const { state, startGame, submitGuess, setCurrentGuess, resetGame } = useGame()
  const { status, difficulty, secret, guesses, attemptsLeft, elapsedSeconds, score } = state

  const [view, setView] = useState<View>('menu')
  const [showSaveModal, setShowSaveModal] = useState(false)
  const [scoreSaved, setScoreSaved] = useState(false)

  const attemptsUsed = difficulty
    ? DIFFICULTY_CONFIGS[difficulty].maxAttempts - attemptsLeft
    : 0

  const handleStartGame = (d: Difficulty) => {
    setScoreSaved(false)
    startGame(d)
    setView('game')
  }

  const handleReset = () => {
    resetGame()
    setView('menu')
  }

  // Called when WinScreen mounts and user wants to save score
  const handleWin = () => {
    if (!scoreSaved && difficulty !== null) {
      setShowSaveModal(true)
    }
  }

  const handleSaveScore = (name: string) => {
    if (!difficulty) return
    savePlayerName(name)
    saveScore({
      playerName: name,
      score,
      difficulty,
      attempts: attemptsUsed,
      time: elapsedSeconds,
      date: new Date().toLocaleDateString(),
    })
    setScoreSaved(true)
    setShowSaveModal(false)
  }

  const handleSkipSave = () => {
    setScoreSaved(true)
    setShowSaveModal(false)
  }

  const highScore = difficulty ? isHighScore(difficulty, score) : false

  return (
    <div className="min-h-screen bg-[#1E1B4B] font-sora flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Background glow blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-700/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-violet-800/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-md flex flex-col items-center gap-6">
        <AnimatePresence mode="wait">

          {/* ── MENU ── */}
          {view === 'menu' && status === 'idle' && (
            <motion.div
              key="menu"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full flex flex-col gap-6"
            >
              <DifficultySelect onSelect={handleStartGame} />

              {/* Leaderboard button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setView('leaderboard')}
                className="w-full py-3 rounded-2xl border border-white/10 bg-white/5
                  hover:bg-white/10 text-indigo-300 hover:text-white
                  transition-colors font-semibold flex items-center justify-center gap-2"
              >
                🏆 View Leaderboard
              </motion.button>
            </motion.div>
          )}

          {/* ── LEADERBOARD ── */}
          {view === 'leaderboard' && (
            <motion.div
              key="leaderboard"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full"
            >
              <Leaderboard onClose={() => setView('menu')} />
            </motion.div>
          )}

          {/* ── PLAYING ── */}
          {view === 'game' && status === 'playing' && (
            <motion.div
              key="playing"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full flex flex-col items-center gap-6"
            >
              <GameBoard
                state={state}
                submitGuess={submitGuess}
                setCurrentGuess={setCurrentGuess}
                onReset={handleReset}
              />
              <GuessHistory guesses={guesses} />
            </motion.div>
          )}

          {/* ── WON ── */}
          {view === 'game' && status === 'won' && difficulty && secret !== null && (
            <motion.div
              key="won"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full"
            >
              <WinScreen
                secret={secret}
                score={score}
                difficulty={difficulty}
                attemptsUsed={attemptsUsed}
                elapsedSeconds={elapsedSeconds}
                scoreSaved={scoreSaved}
                onSaveScore={handleWin}
                onPlayAgain={handleStartGame}
                onChangeMode={handleReset}
                onViewLeaderboard={() => {
                  resetGame()
                  setView('leaderboard')
                }}
              />
            </motion.div>
          )}

          {/* ── LOST ── */}
          {view === 'game' && status === 'lost' && difficulty && secret !== null && (
            <motion.div
              key="lost"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full"
            >
              <LoseScreen
                secret={secret}
                difficulty={difficulty}
                onPlayAgain={handleStartGame}
                onChangeMode={handleReset}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* Save score modal (portal-style, above everything) */}
      {showSaveModal && difficulty && (
        <SaveScoreModal
          initialName={getSavedPlayerName()}
          score={score}
          isHighScore={highScore}
          onSave={handleSaveScore}
          onSkip={handleSkipSave}
        />
      )}
    </div>
  )
}
