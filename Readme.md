# Number Quest

A polished number guessing game built with React 18, TypeScript, and Framer Motion. Guess the secret number within a limited number of attempts and climb the leaderboard.

## Features

- **Three difficulty levels** — Easy (1–50, 10 attempts), Medium (1–100, 7 attempts), Hard (1–500, 5 attempts)
- **Hot/cold proximity system** — color-coded temperature indicator shows how close each guess is
- **Score system** — penalises time and attempts used; rewards speed and efficiency
- **Animated UI** — Framer Motion page transitions, staggered lists, spring animations, canvas confetti on win
- **Synthesised sound effects** — Web Audio API oscillators, no external audio files
- **Persistent leaderboard** — top 10 scores per difficulty stored in localStorage
- **Player name persistence** — name auto-fills on your next save
- **Responsive** — works on mobile and desktop

## Tech Stack

| Layer | Tech |
|---|---|
| Framework | React 18 + TypeScript |
| Build | Vite 5 |
| Styling | Tailwind CSS 3 + Sora font |
| Animation | Framer Motion 11 |
| Sound | Web Audio API (no files) |
| Persistence | localStorage |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build   # production bundle → dist/
npm run preview # preview the production build locally
```

## Scoring

```
score = baseScore − (elapsedSeconds × difficultyMultiplier) − (attemptsUsed × 50)
```

| Difficulty | Base Score | Time Multiplier |
|---|---|---|
| Easy | 1,000 | 5 |
| Medium | 2,000 | 10 |
| Hard | 5,000 | 20 |

Timer starts on your **first guess**, not when the game begins.

## Keyboard Shortcuts

| Key | Action |
|---|---|
| `Enter` | Submit guess |
| `Escape` | Back to menu / close leaderboard |
