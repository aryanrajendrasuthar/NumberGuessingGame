import { Difficulty, LeaderboardEntry } from '../types/game'

const KEY = (d: Difficulty) => `number-quest:leaderboard:${d}`
const NAME_KEY = 'number-quest:playerName'
const MAX_ENTRIES = 10

export function getLeaderboard(difficulty: Difficulty): LeaderboardEntry[] {
  try {
    const raw = localStorage.getItem(KEY(difficulty))
    return raw ? (JSON.parse(raw) as LeaderboardEntry[]) : []
  } catch {
    return []
  }
}

export function saveScore(entry: LeaderboardEntry): LeaderboardEntry[] {
  const existing = getLeaderboard(entry.difficulty)
  const updated = [...existing, entry]
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_ENTRIES)
  localStorage.setItem(KEY(entry.difficulty), JSON.stringify(updated))
  return updated
}

export function isHighScore(difficulty: Difficulty, score: number): boolean {
  const board = getLeaderboard(difficulty)
  if (board.length < MAX_ENTRIES) return true
  return score > (board[board.length - 1]?.score ?? 0)
}

export function getSavedPlayerName(): string {
  return localStorage.getItem(NAME_KEY) ?? ''
}

export function savePlayerName(name: string) {
  localStorage.setItem(NAME_KEY, name)
}

export function getAllLeaderboards(): Record<Difficulty, LeaderboardEntry[]> {
  return {
    easy:   getLeaderboard('easy'),
    medium: getLeaderboard('medium'),
    hard:   getLeaderboard('hard'),
  }
}
