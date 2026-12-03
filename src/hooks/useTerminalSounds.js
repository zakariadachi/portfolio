import { useState, useCallback, useRef } from 'react'

const STORAGE_KEY = 'term-sound-enabled'

export function useTerminalSounds() {
  // Sounds are explicitly OFF by default for a professional UX
  const [soundEnabled, setSoundEnabled] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'true'
    } catch {
      return false
    }
  })

  const audioCtxRef = useRef(null)

  const getContext = useCallback(() => {
    if (typeof window === 'undefined') return null
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return null
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx()
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {})
    }
    return audioCtxRef.current
  }, [])

  const playSound = useCallback(
    (type, forceState) => {
      const enabled = typeof forceState === 'boolean' ? forceState : soundEnabled
      if (!enabled) return
      try {
        const ctx = getContext()
        if (!ctx) return
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()

        if (type === 'click') {
          osc.type = 'triangle'
          osc.frequency.setValueAtTime(880, ctx.currentTime)
          osc.frequency.exponentialRampToValueAtTime(160, ctx.currentTime + 0.015)
          gain.gain.setValueAtTime(0.05, ctx.currentTime)
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.015)
          osc.connect(gain)
          gain.connect(ctx.destination)
          osc.start()
          osc.stop(ctx.currentTime + 0.015)
        } else if (type === 'error') {
          osc.type = 'sawtooth'
          osc.frequency.setValueAtTime(130, ctx.currentTime)
          osc.frequency.linearRampToValueAtTime(85, ctx.currentTime + 0.12)
          gain.gain.setValueAtTime(0.06, ctx.currentTime)
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12)
          osc.connect(gain)
          gain.connect(ctx.destination)
          osc.start()
          osc.stop(ctx.currentTime + 0.12)
        }
      } catch {
        // Ignore audio errors when browser blocks audio context
      }
    },
    [soundEnabled, getContext]
  )

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev
      try {
        localStorage.setItem(STORAGE_KEY, String(next))
      } catch {
        // Ignore storage errors
      }
      return next
    })
  }, [])

  return { soundEnabled, toggleSound, playSound }
}
