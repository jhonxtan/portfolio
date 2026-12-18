'use client'

import { useEffect, useRef } from 'react'

const PARALLAX_LERP = 0.08
const PARALLAX_EPSILON = 0.0005
const PIXEL_SIZE = 3
const SPARKLE_PIXEL = 2
const SPARKLE_DISTANCE = 56
const MAX_SPARKLES = 10

const SPARKLE_COLORS = ['#ffd479', '#ffd479', '#e3a72f', '#ffffff']

// Quadros 3x3 minimalistas de brilho 16-bit
const SPARKLE_FRAMES: string[][] = [
  ['.X.', 'XWX', '.X.'],
  ['.X.', '.W.', '.X.'],
  ['...', '.X.', '...'],
]

// Quadros de rotação da moeda 16-bit (6x8 pixels lógicos)
const COIN_FRAMES: string[][] = [
  ['.kkkk.', 'kWyyYk', 'kWyYyk', 'kWyYyk', 'kWyYyk', 'kWyYyk', 'kYyyYk', '.kkkk.'],
  ['..kk..', '.kWyk.', '.kYyk.', '.kYyk.', '.kYyk.', '.kYyk.', '.kYyk.', '..kk..'],
  ['..kk..', '..kW..', '..kY..', '..kY..', '..kY..', '..kY..', '..kY..', '..kk..'],
  ['..kk..', '.kyWk.', '.kyYk.', '.kyYk.', '.kyYk.', '.kyYk.', '.kyYk.', '..kk..'],
]

const COIN_PALETTE: Record<string, string> = {
  k: '#1b1b20',
  W: '#ffffff',
  y: '#ffd479',
  Y: '#e3a72f',
}

interface Sparkle {
  x: number
  y: number
  vx: number
  vy: number
  age: number
  maxAge: number
  color: string
}

interface CoinPop {
  x: number
  y: number
  vy: number
  age: number
  maxAge: number
}

function snap(value: number, step = PIXEL_SIZE) {
  return Math.round(value / step) * step
}

export function ParallaxBackground() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const finePointerQuery = window.matchMedia('(pointer: fine)')

    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0

    let lastSparkleX: number | null = null
    let lastSparkleY: number | null = null

    const sparkles: Sparkle[] = []
    const coins: CoinPop[] = []

    let rafId: number | null = null
    let listening = false
    let viewportWidth = window.innerWidth
    let viewportHeight = window.innerHeight

    const resizeCanvas = () => {
      viewportWidth = window.innerWidth
      viewportHeight = window.innerHeight
      canvas.width = viewportWidth
      canvas.height = viewportHeight
      ctx.imageSmoothingEnabled = false
    }

    const applyParallax = () => {
      container.style.setProperty('--parallax-x', currentX.toFixed(4))
      container.style.setProperty('--parallax-y', currentY.toFixed(4))
    }

    const spawnSparkle = (x: number, y: number, vx = 0, vy = -0.25, color?: string) => {
      if (sparkles.length >= MAX_SPARKLES) {
        sparkles.shift()
      }
      sparkles.push({
        x,
        y,
        vx,
        vy,
        age: 0,
        maxAge: 16 + Math.floor(Math.random() * 6),
        color: color ?? SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)],
      })
    }

    const drawSparkle = (s: Sparkle) => {
      const progress = s.age / s.maxAge
      const frameIndex = Math.min(SPARKLE_FRAMES.length - 1, Math.floor(progress * SPARKLE_FRAMES.length))
      const frame = SPARKLE_FRAMES[frameIndex]
      const originX = snap(s.x - 1.5 * SPARKLE_PIXEL, SPARKLE_PIXEL)
      const originY = snap(s.y - 1.5 * SPARKLE_PIXEL, SPARKLE_PIXEL)

      ctx.save()
      ctx.globalAlpha = 0.75 * (1 - progress * 0.6)
      for (let row = 0; row < frame.length; row++) {
        const line = frame[row]
        for (let col = 0; col < line.length; col++) {
          const ch = line[col]
          if (ch === '.') continue
          ctx.fillStyle = ch === 'W' ? '#ffffff' : s.color
          ctx.fillRect(originX + col * SPARKLE_PIXEL, originY + row * SPARKLE_PIXEL, SPARKLE_PIXEL, SPARKLE_PIXEL)
        }
      }
      ctx.restore()
    }

    const drawCoin = (c: CoinPop) => {
      const frame = COIN_FRAMES[Math.floor(c.age / 4) % COIN_FRAMES.length]
      const originX = snap(c.x - 3 * PIXEL_SIZE)
      const originY = snap(c.y - 4 * PIXEL_SIZE)

      for (let row = 0; row < frame.length; row++) {
        const line = frame[row]
        for (let col = 0; col < line.length; col++) {
          const ch = line[col]
          if (ch === '.') continue
          ctx.fillStyle = COIN_PALETTE[ch]
          ctx.fillRect(originX + col * PIXEL_SIZE, originY + row * PIXEL_SIZE, PIXEL_SIZE, PIXEL_SIZE)
        }
      }
    }

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
        rafId = null
      }
    }

    const tick = () => {
      const dx = targetX - currentX
      const dy = targetY - currentY
      const parallaxSettled = Math.abs(dx) < PARALLAX_EPSILON && Math.abs(dy) < PARALLAX_EPSILON

      if (parallaxSettled) {
        currentX = targetX
        currentY = targetY
      } else {
        currentX += dx * PARALLAX_LERP
        currentY += dy * PARALLAX_LERP
      }
      applyParallax()

      ctx.clearRect(0, 0, viewportWidth, viewportHeight)

      // Atualiza e desenha brilhos (Starman / Cape trail)
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const s = sparkles[i]
        s.age += 1
        s.x += s.vx
        s.y += s.vy
        if (s.age >= s.maxAge) {
          sparkles.splice(i, 1)
        } else {
          drawSparkle(s)
        }
      }

      // Atualiza e desenha moedas saltando no clique
      for (let i = coins.length - 1; i >= 0; i--) {
        const c = coins[i]
        c.age += 1
        c.y += c.vy
        c.vy += 0.28
        if (c.age >= c.maxAge) {
          // Pequena explosão de 4 brilhos dourados quando a moeda some
          spawnSparkle(c.x - 8, c.y - 6, -0.5, -0.4, '#ffd479')
          spawnSparkle(c.x + 8, c.y - 6, 0.5, -0.4, '#ffd479')
          spawnSparkle(c.x - 6, c.y + 6, -0.4, 0.3, '#e3a72f')
          spawnSparkle(c.x + 6, c.y + 6, 0.4, 0.3, '#e3a72f')
          coins.splice(i, 1)
        } else {
          drawCoin(c)
        }
      }

      if (parallaxSettled && sparkles.length === 0 && coins.length === 0) {
        rafId = null
        return
      }

      rafId = window.requestAnimationFrame(tick)
    }

    const scheduleTick = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      const width = viewportWidth || 1
      const height = viewportHeight || 1

      targetX = (event.clientX / width - 0.5) * 2
      targetY = (event.clientY / height - 0.5) * 2

      if (lastSparkleX === null || lastSparkleY === null) {
        lastSparkleX = event.clientX
        lastSparkleY = event.clientY
      } else {
        const dist = Math.hypot(event.clientX - lastSparkleX, event.clientY - lastSparkleY)
        if (dist >= SPARKLE_DISTANCE) {
          lastSparkleX = event.clientX
          lastSparkleY = event.clientY
          const jitterX = (Math.random() - 0.5) * 8
          const jitterY = (Math.random() - 0.5) * 8
          spawnSparkle(
            event.clientX + jitterX,
            event.clientY + jitterY,
            (Math.random() - 0.5) * 0.2,
            -0.2 - Math.random() * 0.2
          )
        }
      }

      scheduleTick()
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return
      coins.push({
        x: event.clientX,
        y: event.clientY - 10,
        vy: -5.4,
        age: 0,
        maxAge: 26,
      })
      scheduleTick()
    }

    const handlePointerLeave = () => {
      lastSparkleX = null
      lastSparkleY = null
      targetX = 0
      targetY = 0
      scheduleTick()
    }

    const startListening = () => {
      if (listening) return
      listening = true
      resizeCanvas()
      window.addEventListener('resize', resizeCanvas, { passive: true })
      window.addEventListener('pointermove', handlePointerMove, { passive: true })
      window.addEventListener('pointerdown', handlePointerDown, { passive: true })
      document.documentElement.addEventListener('pointerleave', handlePointerLeave)
    }

    const stopListening = () => {
      if (!listening) return
      listening = false
      window.removeEventListener('resize', resizeCanvas)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerdown', handlePointerDown)
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave)
      stopLoop()
      sparkles.length = 0
      coins.length = 0
      lastSparkleX = null
      lastSparkleY = null
      targetX = 0
      targetY = 0
      currentX = 0
      currentY = 0
      applyParallax()
      ctx.clearRect(0, 0, canvas.width, canvas.height)
    }

    const syncPreferences = () => {
      if (reducedMotionQuery.matches || !finePointerQuery.matches) {
        stopListening()
      } else {
        startListening()
      }
    }

    syncPreferences()
    reducedMotionQuery.addEventListener('change', syncPreferences)
    finePointerQuery.addEventListener('change', syncPreferences)

    return () => {
      stopListening()
      reducedMotionQuery.removeEventListener('change', syncPreferences)
      finePointerQuery.removeEventListener('change', syncPreferences)
    }
  }, [])

  return (
    <div ref={containerRef} className="parallax-bg" aria-hidden="true">
      {/* Camada 1: estrelas distantes */}
      <div className="parallax-layer parallax-stars-far" />

      {/* Camada 2: estrelas intermediárias */}
      <div className="parallax-layer parallax-stars-mid" />

      {/* Camada 3: nuvens distantes */}
      <div className="parallax-layer parallax-clouds-far">
        <span className="parallax-cloud parallax-cloud-2" />
        <span className="parallax-cloud parallax-cloud-4" />
        <span className="parallax-cloud parallax-cloud-5" />
      </div>

      {/* Camada 4: nuvens próximas */}
      <div className="parallax-layer parallax-clouds-near">
        <span className="parallax-cloud parallax-cloud-1" />
        <span className="parallax-cloud parallax-cloud-3" />
      </div>

      {/* Partículas 16-bit estilo Super Mario World (brilhos de Starman e moedas) */}
      <canvas ref={canvasRef} className="parallax-fx-canvas" />
    </div>
  )
}
