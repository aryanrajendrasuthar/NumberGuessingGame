export type Difficulty = 'easy' | 'medium' | 'hard'

export type GameStatus = 'idle' | 'playing' | 'won' | 'lost'

export type HintType = 'too-high' | 'too-low' | 'correct' | null

export interface DifficultyConfig {
  label: string
  min: number
  max: number
  maxAttempts: number
  baseScore: number
  difficultyMultiplier: number
}

export interface GuessEntry {
  value: number
  hint: 'too-high' | 'too-low'
  proximity: number // 0-1, 1 = very close
}

export interface GameState {
  status: GameStatus
  difficulty: Difficulty | null
  secret: number | null
  guesses: GuessEntry[]
  currentGuess: string
  attemptsLeft: number
  startTime: number | null
  elapsedSeconds: number
  score: number
  playerName: string
}

export interface LeaderboardEntry {
  playerName: string
  score: number
  difficulty: Difficulty
  attempts: number
  time: number
  date: string
}

export const DIFFICULTY_CONFIGS: Record<Difficulty, DifficultyConfig> = {
  easy: {
    label: 'Easy',
    min: 1,
    max: 50,
    maxAttempts: 10,
    baseScore: 1000,
    difficultyMultiplier: 5,
  },
  medium: {
    label: 'Medium',
    min: 1,
    max: 100,
    maxAttempts: 7,
    baseScore: 2000,
    difficultyMultiplier: 10,
  },
  hard: {
    label: 'Hard',
    min: 1,
    max: 500,
    maxAttempts: 5,
    baseScore: 5000,
    difficultyMultiplier: 20,
  },
}
