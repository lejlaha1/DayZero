import { useEffect, useRef } from 'react'
import { SUN_MOODS } from '../data/quietMoods.js'

// The living background of the Quiet Room, drawn on a <canvas>.
// Moon moods are drawn here: 'night' (stars), 'rain' (rain on dark glass), 'water' (still water, moon).
// Sun moods ('beach', 'tropical', 'meadow') are photos behind the canvas (see QuietRoom),
// so for them the canvas stays see-through and only adds ripples and your lights.
// Tapping anywhere sends out a slow ripple. Past visits show as small warm lights.

const SKY = {
  night: ['#121b22', '#1e2a2d'],
  rain: ['#182126', '#243032'],
  water: ['#141e26', '#1b2c2d'],
}

const GLOW = '220, 235, 228' // the soft mint-white used for light, as r, g, b
const WARM = '240, 222, 178' // the warm colour of your own lights
const FOAM = '255, 255, 255'

// A tiny random generator that always gives the same numbers for the same seed,
// so each of your lights keeps its place in the room.
function seededRandom(seed) {
  let state = seed % 2147483647
  if (state <= 0) state += 2147483646
  return () => (state = (state * 16807) % 2147483647) / 2147483647
}

// Where a past visit's light sits (as fractions of the room), kept away from the centre.
function lightPosition(timestamp) {
  const random = seededRandom(Math.floor(timestamp / 1000))
  let x = 0.06 + random() * 0.88
  let y = 0.08 + random() * 0.84
  const dx = x - 0.5
  const dy = y - 0.5
  if (Math.hypot(dx * 1.6, dy) < 0.22) {
    x = 0.5 + dx * 2.4
    y = 0.5 + dy * 2.4
  }
  return { x, y, phase: random() * Math.PI * 2 }
}

// Where other people's dots would sit, once a presence server exists.
function presencePosition(i) {
  const angle = i * 2.399963 // the "golden angle" spreads dots evenly
  const distance = 0.22 + ((i * 37) % 26) / 100
  return { x: 0.5 + Math.cos(angle) * distance * 0.9, y: 0.5 + Math.sin(angle) * distance }
}

function QuietCanvas({ mood, pastVisits, othersCount }) {
  const canvasRef = useRef(null)
  const ripplesRef = useRef([])
  // The drawing loop reads the latest props from here, so it never has to restart.
  const propsRef = useRef({ mood, pastVisits, othersCount })

  useEffect(() => {
    propsRef.current = { mood, pastVisits, othersCount }
  }, [mood, pastVisits, othersCount])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let frameId = 0
    let lastTime = performance.now() / 1000

    const stars = Array.from({ length: 140 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: Math.random() < 0.9 ? 0.6 + Math.random() * 0.8 : 1.6,
      speed: 0.3 + Math.random() * 1.2,
      phase: Math.random() * Math.PI * 2,
    }))
    let shootingStar = null
    let nextShootingStar = 6

    let drops = []
    function makeDrops() {
      drops = Array.from({ length: Math.round((width * height) / 5000) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        length: 8 + Math.random() * 18,
        speed: 260 + Math.random() * 320,
      }))
    }

    function resize() {
      const ratio = window.devicePixelRatio || 1
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      makeDrops()
    }

    function drawSky(colours) {
      const gradient = ctx.createLinearGradient(0, 0, 0, height)
      gradient.addColorStop(0, colours[0])
      gradient.addColorStop(1, colours[1])
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, width, height)
    }

    function drawNight(time) {
      for (const star of stars) {
        const twinkle = calm ? 0.6 : 0.5 + 0.5 * Math.sin(time * star.speed + star.phase)
        ctx.fillStyle = `rgba(${GLOW}, ${0.15 + twinkle * 0.6})`
        ctx.beginPath()
        ctx.arc(star.x * width, star.y * height, star.size, 0, Math.PI * 2)
        ctx.fill()
      }

      if (calm) return
      if (!shootingStar && time > nextShootingStar) {
        shootingStar = { start: time, x: Math.random() * width * 0.7, y: Math.random() * height * 0.35 }
      }
      if (shootingStar) {
        const progress = (time - shootingStar.start) / 1.4
        if (progress >= 1) {
          shootingStar = null
          nextShootingStar = time + 12 + Math.random() * 14
        } else {
          const headX = shootingStar.x + progress * 260
          const headY = shootingStar.y + progress * 110
          const tail = ctx.createLinearGradient(headX - 90, headY - 38, headX, headY)
          tail.addColorStop(0, `rgba(${GLOW}, 0)`)
          tail.addColorStop(1, `rgba(${GLOW}, ${0.7 * Math.sin(progress * Math.PI)})`)
          ctx.strokeStyle = tail
          ctx.lineWidth = 1.4
          ctx.beginPath()
          ctx.moveTo(headX - 90, headY - 38)
          ctx.lineTo(headX, headY)
          ctx.stroke()
        }
      }
    }

    function drawRain(delta) {
      ctx.strokeStyle = `rgba(${GLOW}, 0.16)`
      ctx.lineWidth = 1
      ctx.beginPath()
      for (const drop of drops) {
        if (!calm) {
          drop.y += drop.speed * delta
          drop.x -= drop.speed * delta * 0.12
          if (drop.y > height) {
            drop.y = -drop.length
            drop.x = Math.random() * (width + 60)
          }
        }
        ctx.moveTo(drop.x, drop.y)
        ctx.lineTo(drop.x - drop.length * 0.12, drop.y + drop.length)
      }
      ctx.stroke()

      // a little mist at the bottom, like a window fogging up
      const mist = ctx.createLinearGradient(0, height * 0.65, 0, height)
      mist.addColorStop(0, `rgba(${GLOW}, 0)`)
      mist.addColorStop(1, `rgba(${GLOW}, 0.07)`)
      ctx.fillStyle = mist
      ctx.fillRect(0, height * 0.65, width, height * 0.35)
    }

    function drawWater(time) {
      const horizon = height * 0.42
      const moonX = width * 0.5
      const moonY = height * 0.17

      const halo = ctx.createRadialGradient(moonX, moonY, 0, moonX, moonY, 90)
      halo.addColorStop(0, `rgba(${GLOW}, 0.16)`)
      halo.addColorStop(1, `rgba(${GLOW}, 0)`)
      ctx.fillStyle = halo
      ctx.fillRect(moonX - 90, moonY - 90, 180, 180)
      ctx.fillStyle = `rgba(${GLOW}, 0.75)`
      ctx.beginPath()
      ctx.arc(moonX, moonY, 16, 0, Math.PI * 2)
      ctx.fill()

      // slow waves: many faint lines, closer together near the horizon
      const t = calm ? 0 : time
      for (let row = 0; row < 26; row++) {
        const depth = row / 25
        const y = horizon + Math.pow(depth, 1.6) * (height - horizon)
        ctx.strokeStyle = `rgba(${GLOW}, ${0.03 + depth * 0.05})`
        ctx.lineWidth = 1
        ctx.beginPath()
        for (let x = 0; x <= width; x += 16) {
          const wave = Math.sin(x * 0.012 + t * 0.5 + row * 0.9) * (1 + depth * 4)
          if (x === 0) ctx.moveTo(x, y + wave)
          else ctx.lineTo(x, y + wave)
        }
        ctx.stroke()
      }

      // the moon's broken reflection on the water
      for (let row = 0; row < 14; row++) {
        const y = horizon + 10 + row * 14
        const shimmer = calm ? 1 : 0.6 + 0.4 * Math.sin(t * 1.3 + row * 1.7)
        const halfWidth = (6 + row * 2.5) * shimmer
        ctx.fillStyle = `rgba(${GLOW}, ${0.22 - row * 0.013})`
        ctx.fillRect(moonX - halfWidth, y, halfWidth * 2, 2)
      }
    }

    function drawRipples(time, squash, colour) {
      ripplesRef.current = ripplesRef.current.filter((ripple) => time - ripple.start < 4)
      for (const ripple of ripplesRef.current) {
        const age = (time - ripple.start) / 4
        for (let ring = 0; ring < 3; ring++) {
          const radius = age * 150 + ring * 16
          ctx.strokeStyle = `rgba(${colour}, ${(1 - age) * 0.4 * (1 - ring * 0.3)})`
          ctx.lineWidth = 1.2
          ctx.beginPath()
          ctx.ellipse(ripple.x, ripple.y, radius, radius * squash, 0, 0, Math.PI * 2)
          ctx.stroke()
        }
      }
    }

    function drawLights(time, visits, colour) {
      for (const visit of visits.slice(-80)) {
        const { x, y, phase } = lightPosition(visit)
        const glowStrength = calm ? 0.8 : 0.6 + 0.4 * Math.sin(time * 0.6 + phase)
        const px = x * width
        const py = y * height
        const glow = ctx.createRadialGradient(px, py, 0, px, py, 14)
        glow.addColorStop(0, `rgba(${colour}, ${0.5 * glowStrength})`)
        glow.addColorStop(1, `rgba(${colour}, 0)`)
        ctx.fillStyle = glow
        ctx.fillRect(px - 14, py - 14, 28, 28)
        ctx.fillStyle = `rgba(${colour}, ${0.9 * glowStrength})`
        ctx.beginPath()
        ctx.arc(px, py, 2.2, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    function drawPresence(time, count) {
      for (let i = 0; i < Math.min(count, 60); i++) {
        const { x, y } = presencePosition(i)
        const pulse = calm ? 0.5 : 0.35 + 0.3 * Math.sin(time * 0.8 + i)
        ctx.fillStyle = `rgba(168, 185, 165, ${pulse})`
        ctx.beginPath()
        ctx.arc(x * width, y * height, 4 + (i % 3) * 1.5, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    function frame() {
      const time = performance.now() / 1000
      const delta = Math.min(time - lastTime, 0.1)
      lastTime = time
      const { mood: currentMood, pastVisits: visits, othersCount: others } = propsRef.current

      const day = SUN_MOODS.includes(currentMood)
      if (day) ctx.clearRect(0, 0, width, height)
      else drawSky(SKY[currentMood] ?? SKY.night)
      if (currentMood === 'night') drawNight(time)
      if (currentMood === 'rain') drawRain(delta)
      if (currentMood === 'water') drawWater(time)
      // On the photos your lights are a warmer gold, so they still stand out.
      drawLights(time, visits, day ? '255, 205, 140' : WARM)
      if (others) drawPresence(time, others)
      drawRipples(time, currentMood === 'water' || currentMood === 'beach' || currentMood === 'tropical' ? 0.35 : 1, day ? FOAM : GLOW)

      frameId = requestAnimationFrame(frame)
    }

    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    resize()
    frame()

    return () => {
      cancelAnimationFrame(frameId)
      observer.disconnect()
    }
  }, [])

  function handlePointerDown(event) {
    const rect = canvasRef.current.getBoundingClientRect()
    ripplesRef.current.push({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      start: performance.now() / 1000,
    })
  }

  return <canvas ref={canvasRef} className="quiet-canvas" onPointerDown={handlePointerDown} aria-hidden="true" />
}

export default QuietCanvas
