const STORAGE_KEY = 'number-quest:sound'

let ctx: AudioContext | null = null

function getCtx(): AudioContext {
  if (!ctx) ctx = new AudioContext()
  // Resume if suspended (browser autoplay policy)
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

export function isSoundEnabled(): boolean {
  return localStorage.getItem(STORAGE_KEY) !== 'off'
}

export function setSoundEnabled(on: boolean) {
  localStorage.setItem(STORAGE_KEY, on ? 'on' : 'off')
}

function tone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  gain = 0.3,
  startDelay = 0,
) {
  if (!isSoundEnabled()) return
  const ac = getCtx()
  const osc = ac.createOscillator()
  const g = ac.createGain()
  osc.connect(g)
  g.connect(ac.destination)
  osc.type = type
  osc.frequency.setValueAtTime(freq, ac.currentTime + startDelay)
  g.gain.setValueAtTime(0, ac.currentTime + startDelay)
  g.gain.linearRampToValueAtTime(gain, ac.currentTime + startDelay + 0.01)
  g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + startDelay + duration)
  osc.start(ac.currentTime + startDelay)
  osc.stop(ac.currentTime + startDelay + duration)
}

export function playClick() {
  tone(600, 0.06, 'square', 0.08)
}

export function playTooHigh() {
  // Descending two-note: high → lower
  tone(660, 0.12, 'sine', 0.25, 0)
  tone(440, 0.18, 'sine', 0.2, 0.12)
}

export function playTooLow() {
  // Ascending two-note: low → higher
  tone(330, 0.12, 'sine', 0.25, 0)
  tone(550, 0.18, 'sine', 0.2, 0.12)
}

export function playHot() {
  // Sizzling short high ping
  tone(880, 0.1, 'triangle', 0.22, 0)
  tone(1100, 0.08, 'triangle', 0.15, 0.08)
}

export function playCold() {
  // Icy low pulse
  tone(200, 0.18, 'sine', 0.2, 0)
}

export function playWin() {
  // Ascending fanfare: C-E-G-C
  const notes = [523, 659, 784, 1047]
  notes.forEach((freq, i) => tone(freq, 0.22, 'triangle', 0.28, i * 0.14))
  // Final chord shimmer
  setTimeout(() => {
    tone(1047, 0.4, 'sine', 0.18, 0)
    tone(1319, 0.4, 'sine', 0.12, 0)
  }, notes.length * 140)
}

export function playLose() {
  // Descending sad trombone: G-E-C-A
  const notes = [392, 330, 262, 220]
  notes.forEach((freq, i) => tone(freq, 0.28, 'sawtooth', 0.15, i * 0.18))
}

export function playSave() {
  tone(880, 0.08, 'sine', 0.2, 0)
  tone(1100, 0.15, 'sine', 0.18, 0.08)
}

/** Play a hint sound scaled by proximity (0=cold, 1=hot) */
export function playHint(proximity: number) {
  if (proximity >= 0.75) playHot()
  else if (proximity <= 0.2) playCold()
}
