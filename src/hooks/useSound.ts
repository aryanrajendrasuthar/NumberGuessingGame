import { useCallback, useState } from 'react'
import { isSoundEnabled, setSoundEnabled } from '../utils/sound'

export function useSound() {
  const [soundOn, setSoundOn] = useState(isSoundEnabled)

  const toggleSound = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev
      setSoundEnabled(next)
      return next
    })
  }, [])

  return { soundOn, toggleSound }
}
