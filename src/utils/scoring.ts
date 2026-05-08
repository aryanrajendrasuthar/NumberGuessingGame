import { Difficulty, DIFFICULTY_CONFIGS } from '../types/game'

export function calculateScore(
  difficulty: Difficulty,
  elapsedSeconds: number,
  attemptsUsed: number,
): number {
  const config = DIFFICULTY_CONFIGS[difficulty]
  const timePenalty = elapsedSeconds * config.difficultyMultiplier
  const attemptPenalty = attemptsUsed * 50
  return Math.max(0, config.baseScore - timePenalty - attemptPenalty)
}

export function calculateProximity(guess: number, secret: number, max: number): number {
  const distance = Math.abs(guess - secret)
  return Math.max(0, 1 - distance / max)
}

export function getHintTemperature(proximity: number): string {
  if (proximity >= 0.9) return 'Scorching!'
  if (proximity >= 0.75) return 'Very Hot!'
  if (proximity >= 0.55) return 'Hot'
  if (proximity >= 0.35) return 'Warm'
  if (proximity >= 0.2) return 'Cool'
  return 'Freezing Cold'
}

export function getTemperatureColor(proximity: number): string {
  if (proximity >= 0.9) return '#FF1744'
  if (proximity >= 0.75) return '#FF6D00'
  if (proximity >= 0.55) return '#FF9100'
  if (proximity >= 0.35) return '#FFEA00'
  if (proximity >= 0.2) return '#40C4FF'
  return '#0091EA'
}
