import { AnimatePresence, motion } from 'framer-motion'
import { useGame } from './hooks/useGame'
import { DifficultySelect } from './components/DifficultySelect'
import { GameBoard } from './components/GameBoard'
import { GuessHistory } from './components/GuessHistory'
import { WinScreen, LoseScreen } from './components/WinScreen'
import { Difficulty, DIFFICULTY_CONFIGS } from './types/game'

const pageVariants = {
  initial: { opacity: 0, y: 24, scale: 0.97 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: 'easeOut' } },
  exit:    { opacity: 0, y: -16, scale: 0.97, transition: { duration: 0.25, ease: 'easeIn' } },
}

export default function App() {
  const { state, startGame, submitGuess, setCurrentGuess, resetGame } = useGame()
  const { status, difficulty, secret, guesses, attemptsLeft, elapsedSeconds, score } = state

  const attemptsUsed = difficulty
    ? DIFFICULTY_CONFIGS[difficulty].maxAttempts - attemptsLeft
    : 0

  return (
    <div className="min-h-screen bg-[#1E1B4B] font-sora flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Background glow blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-700/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-md flex flex-col items-center gap-6">
        <AnimatePresence mode="wait">
          {status === 'idle' && (
            <motion.div
              key="difficulty"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full"
            >
              <DifficultySelect onSelect={(d: Difficulty) => startGame(d)} />
            </motion.div>
          )}

          {status === 'playing' && (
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
                onReset={resetGame}
              />
              <GuessHistory guesses={guesses} />
            </motion.div>
          )}

          {status === 'won' && difficulty && secret !== null && (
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
                onPlayAgain={(d) => startGame(d)}
                onChangeMode={resetGame}
              />
            </motion.div>
          )}

          {status === 'lost' && difficulty && secret !== null && (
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
                onPlayAgain={(d) => startGame(d)}
                onChangeMode={resetGame}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
