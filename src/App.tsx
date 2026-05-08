import { useGame } from './hooks/useGame'
import { DifficultySelect } from './components/DifficultySelect'
import { GameBoard } from './components/GameBoard'
import { GuessHistory } from './components/GuessHistory'
import { WinScreen, LoseScreen } from './components/WinScreen'
import { Difficulty, DIFFICULTY_CONFIGS } from './types/game'

export default function App() {
  const { state, startGame, submitGuess, setCurrentGuess, resetGame } = useGame()
  const { status, difficulty, secret, guesses, attemptsLeft, elapsedSeconds, score } = state

  const attemptsUsed = difficulty
    ? DIFFICULTY_CONFIGS[difficulty].maxAttempts - attemptsLeft
    : 0

  return (
    <div className="min-h-screen bg-[#1E1B4B] font-sora flex flex-col items-center justify-start px-4 py-12">
      <div className="w-full max-w-md flex flex-col items-center gap-8">

        {status === 'idle' && (
          <DifficultySelect onSelect={(d: Difficulty) => startGame(d)} />
        )}

        {status === 'playing' && (
          <>
            <GameBoard
              state={state}
              submitGuess={submitGuess}
              setCurrentGuess={setCurrentGuess}
              onReset={resetGame}
            />
            <GuessHistory guesses={guesses} />
          </>
        )}

        {status === 'won' && difficulty && secret !== null && (
          <WinScreen
            secret={secret}
            score={score}
            difficulty={difficulty}
            attemptsUsed={attemptsUsed}
            elapsedSeconds={elapsedSeconds}
            onPlayAgain={(d) => startGame(d)}
            onChangeMode={resetGame}
          />
        )}

        {status === 'lost' && difficulty && secret !== null && (
          <LoseScreen
            secret={secret}
            difficulty={difficulty}
            onPlayAgain={(d) => startGame(d)}
            onChangeMode={resetGame}
          />
        )}

      </div>
    </div>
  )
}
