import { useEffect, useRef } from 'react'

export function MatrixRain({ onClose }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId

    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.clientWidth || 400
      canvas.height = canvas.parentElement?.clientHeight || 300
    }
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    const chars = '01JAVA$SPRING#ANGULAR@DOCKER'
    const fontSize = 13
    const columns = Math.floor(canvas.width / fontSize) + 1
    const drops = Array(columns).fill(1)

    const draw = () => {
      ctx.fillStyle = 'rgba(9, 14, 26, 0.12)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = '#38bdf8'
      ctx.font = `${fontSize}px monospace`

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)]
        const x = i * fontSize
        const y = drops[i] * fontSize
        ctx.fillText(text, x, y)
        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0
        }
        drops[i]++
      }
      animationFrameId = requestAnimationFrame(draw)
    }

    draw()

    const handleExit = () => onClose()
    window.addEventListener('keydown', handleExit)

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', resizeCanvas)
      window.removeEventListener('keydown', handleExit)
    }
  }, [onClose])

  return (
    <div
      onClick={onClose}
      role="button"
      tabIndex={0}
      aria-label="Close matrix visual overlay"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') onClose()
      }}
      className="absolute inset-0 z-30 bg-[#090e1a] cursor-pointer overflow-hidden"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
      <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-slate-900/90 border border-sky-500/40 text-sky-400 font-mono text-[11px]">
        Click or press any key to exit
      </span>
    </div>
  )
}
