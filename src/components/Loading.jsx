import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

export default function Loading({ onEnter }) {
  const [showContent, setShowContent] = useState(false)
  const [showButton, setShowButton] = useState(false)
  const canvasRef = useRef(null)

  useEffect(() => {
    const contentTimer = setTimeout(() => setShowContent(true), 500)
    const buttonTimer = setTimeout(() => setShowButton(true), 1500)
    return () => {
      clearTimeout(contentTimer)
      clearTimeout(buttonTimer)
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let particles = []
    let animationId

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.vx = (Math.random() - 0.5) * 0.5
        this.vy = (Math.random() - 0.5) * 0.5
        this.size = Math.random() * 100 + 50
        this.opacity = Math.random() * 0.1
      }
      update() {
        this.x += this.vx
        this.y += this.vy
        if (this.x < -this.size) this.x = canvas.width + this.size
        if (this.x > canvas.width + this.size) this.x = -this.size
        if (this.y < -this.size) this.y = canvas.height + this.size
        if (this.y > canvas.height + this.size) this.y = -this.size
      }
      draw() {
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size)
        gradient.addColorStop(0, `rgba(100, 100, 100, ${this.opacity})`)
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)')
        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    for (let i = 0; i < 15; i++) {
      particles.push(new Particle())
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => { p.update(); p.draw() })
      animationId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div className="fixed inset-0 z-[9999] bg-ink-black overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink-black via-transparent to-ink-black opacity-80" />
      <div className="absolute inset-0 bg-gradient-to-b from-red-900/10 via-transparent to-ink-black" />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        {showContent && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <svg viewBox="0 0 100 100" className="w-32 h-32 md:w-40 md:h-40">
              <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(181, 28, 28, 0.8)" strokeWidth="2" />
              <circle cx="50" cy="50" r="38" fill="none" stroke="rgba(181, 28, 28, 0.4)" strokeWidth="1" />
              <line x1="50" y1="15" x2="50" y2="85" stroke="rgba(245, 245, 245, 0.9)" strokeWidth="3" strokeLinecap="round" />
              <circle cx="50" cy="18" r="8" fill="none" stroke="rgba(245, 245, 245, 0.7)" strokeWidth="2" />
              <line x1="20" y1="35" x2="35" y2="35" stroke="rgba(245, 245, 245, 0.9)" strokeWidth="2" strokeLinecap="round" />
              <line x1="20" y1="45" x2="35" y2="45" stroke="rgba(245, 245, 245, 0.9)" strokeWidth="2" strokeLinecap="round" />
              <line x1="20" y1="55" x2="35" y2="55" stroke="rgba(245, 245, 245, 0.9)" strokeWidth="2" strokeLinecap="round" />
              <line x1="65" y1="35" x2="80" y2="35" stroke="rgba(181, 28, 28, 0.9)" strokeWidth="2" strokeLinecap="round" />
              <line x1="65" y1="45" x2="80" y2="45" stroke="rgba(181, 28, 28, 0.9)" strokeWidth="2" strokeLinecap="round" />
              <line x1="65" y1="55" x2="80" y2="55" stroke="rgba(181, 28, 28, 0.9)" strokeWidth="2" strokeLinecap="round" />
              <circle cx="45" cy="45" r="3" fill="rgba(245, 245, 245, 0.9)" />
              <circle cx="55" cy="45" r="3" fill="rgba(181, 28, 28, 0.9)" />
            </svg>
          </motion.div>
        )}

        {showContent && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-center mt-8"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-paper-white">
              DHAYANANDH
            </h1>
            <p className="mt-4 text-lg md:text-xl text-gray-400 tracking-widest uppercase">
              Full Stack Developer
            </p>
          </motion.div>
        )}

        {showButton && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-12"
          >
            <motion.button
              onClick={onEnter}
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(181, 28, 28, 0.5)" }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-transparent border-2 border-seal-red text-paper-white font-semibold tracking-widest uppercase"
            >
              Enter The Arena
            </motion.button>
          </motion.div>
        )}
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-ink-black to-transparent" />
    </div>
  )
}

