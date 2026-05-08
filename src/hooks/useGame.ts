import { useCallback, useEffect, useRef, useState } from 'react'
import {
  Difficulty,
  DIFFICULTY_CONFIGS,
  GameState,
  GuessEntry,
} from '../types/game'
import { calculateProximity, calculateScore } from '../utils/scoring'
import {
  playTooHigh,
  playTooLow,
  playHint,
  playWin,
  playLose,
} from '../utils/sound'

const initialState: GameState = {
  status: 'idle',
  difficulty: null,
  secret: null,
  guesses: [],
  currentGuess: '',
  attemptsLeft: 0,
  startTime: null,
  elapsedSeconds: 0,
  score: 0,
  playerName: '',
}

export function useGame() {
  const [state, setState] = useState<GameState>(initialState)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const ensureTimerRunning = useCallback((startTime: number) => {
    if (timerRef.current) return
    timerRef.current = setInterval(() => {
      setState((prev) => ({
        ...prev,
        elapsedSeconds: prev.startTime
          ? Math.floor((Date.now() - prev.startTime) / 1000)
          : 0,
      }))
    }, 1000)
    setState((prev) => ({ ...prev, startTime: prev.startTime ?? startTime }))
  }, [])

  useEffect(() => {
    return () => stopTimer()
  }, [stopTimer])

  const startGame = useCallback(
    (difficulty: Difficulty) => {
      stopTimer()
      const config = DIFFICULTY_CONFIGS[difficulty]
      const secret =
        Math.floor(Math.random() * (config.max - config.min + 1)) + config.min
      setState({
        ...initialState,
        status: 'playing',
        difficulty,
        secret,
        attemptsLeft: config.maxAttempts,
        startTime: null,
        elapsedSeconds: 0,
      })
    },
    [stopTimer],
  )

  const submitGuess = useCallback(() => {
    setState((prev) => {
      if (prev.status !== 'playing' || !prev.secret || !prev.difficulty) return prev

      const value = parseInt(prev.currentGuess, 10)
      const config = DIFFICULTY_CONFIGS[prev.difficulty]
      if (isNaN(value) || value < config.min || value > config.max) return prev

      const now = Date.now()
      const startTime = prev.startTime ?? now
      if (!prev.startTime) ensureTimerRunning(startTime)

      const isCorrect = value === prev.secret
      const hint: GuessEntry['hint'] = value > prev.secret ? 'too-high' : 'too-low'
      const proximity = calculateProximity(value, prev.secret, config.max)
      const newGuess: GuessEntry = { value, hint, proximity }
      const newGuesses = [...prev.guesses, newGuess]
      const newAttemptsLeft = prev.attemptsLeft - 1

      if (isCorrect) {
        stopTimer()
        const elapsed = Math.floor((now - startTime) / 1000)
        const attemptsUsed = config.maxAttempts - newAttemptsLeft
        const score = calculateScore(prev.difficulty, elapsed, attemptsUsed)
        // Fire sounds after state update
        setTimeout(playWin, 0)
        return {
          ...prev,
          status: 'won',
          guesses: newGuesses,
          currentGuess: '',
          attemptsLeft: newAttemptsLeft,
          startTime,
          score,
          elapsedSeconds: elapsed,
        }
      }

      if (newAttemptsLeft === 0) {
        stopTimer()
        setTimeout(playLose, 0)
        return {
          ...prev,
          status: 'lost',
          guesses: newGuesses,
          currentGuess: '',
          attemptsLeft: 0,
          startTime,
        }
      }

      // Play directional + proximity hint sounds
      setTimeout(() => {
        if (hint === 'too-high') playTooHigh(); else playTooLow()
        playHint(proximity)
      }, 0)

      return {
        ...prev,
        guesses: newGuesses,
        currentGuess: '',
        attemptsLeft: newAttemptsLeft,
        startTime,
      }
    })
  }, [stopTimer, ensureTimerRunning])

  const setCurrentGuess = useCallback((value: string) => {
    setState((prev) => ({ ...prev, currentGuess: value }))
  }, [])

  const setPlayerName = useCallback((name: string) => {
    setState((prev) => ({ ...prev, playerName: name }))
  }, [])

  const resetGame = useCallback(() => {
    stopTimer()
    setState(initialState)
  }, [stopTimer])

  return { state, startGame, submitGuess, setCurrentGuess, setPlayerName, resetGame }
}
