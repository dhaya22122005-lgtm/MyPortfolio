import React, { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function InkBackground() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll()
  
  // Parallax transforms
  const mountainY = useTransform(scrollYProgress, [0, 1], [0, 100])
  const templeY = useTransform(scrollYProgress, [0, 1], [0, 50])
  const smokeY = useTransform(scrollYProgress, [0, 0.5], [0, -30])
  const lightOpacity = useTransform(scrollYProgress, [0, 0.3], [0.3, 0])

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Base background */}
      <div className="absolute inset-0 bg-ink-black" />
      
      {/* Dramatic light rays from top */}
      <motion.div 
        style={{ opacity: lightOpacity }}
        className="absolute inset-0 bg-gradient-to-b from-red-900/20 via-transparent to-transparent"
      />
      
      {/* Light beams */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-0 left-1/4 w-96 h-full bg-gradient-to-b from-red-900/30 via-red-900/10 to-transparent transform -skew-x-12"
        />
        <motion.div
          animate={{
            opacity: [0.03, 0.08, 0.03],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute top-0 right-1/3 w-64 h-full bg-gradient-to-b from-red-800/20 via-transparent to-transparent transform skew-x-12"
        />
      </div>

      {/* Animated smoke/mist layer */}
      <motion.div 
        style={{ y: smokeY }}
        className="absolute inset-0"
      >
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -30, 0],
            opacity: [0.1, 0.15, 0.1]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          className="absolute top-1/4 -left-40 w-[500px] h-[500px] bg-gray-800/10 rounded-full blur-3xl"
        />
        
        <motion.div
          animate={{
            x: [0, -60, 0],
            y: [0, 40, 0],
            opacity: [0.08, 0.12, 0.08]
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 5
          }}
          className="absolute top-1/2 -right-40 w-[450px] h-[450px] bg-gray-800/10 rounded-full blur-3xl"
        />
        
        <motion.div
          animate={{
            x: [0, 40, 0],
            y: [0, -60, 0],
            opacity: [0.1, 0.14, 0.1]
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 10
          }}
          className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-gray-800/10 rounded-full blur-3xl"
        />
      </motion.div>

      {/* Mountain silhouettes - Layer 1 (far) */}
      <motion.div 
        style={{ y: mountainY }}
        className="absolute bottom-0 left-0 right-0"
      >
        <svg 
          viewBox="0 0 1440 320" 
          preserveAspectRatio="none" 
          className="w-full h-48 md:h-64"
        >
          <defs>
            <linearGradient id="mountainGradient1" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1a1a1a" />
              <stop offset="100%" stopColor="#000000" />
            </linearGradient>
          </defs>
          <path 
            fill="url(#mountainGradient1)"
            d="M0,320 L0,250 Q200,150 400,200 T800,180 T1200,220 T1440,200 L1440,320 Z"
            className="opacity-80"
          />
        </svg>
      </motion.div>

      {/* Mountain silhouettes - Layer 2 (closer) */}
      <motion.div 
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, 70]) }}
        className="absolute bottom-0 left-0 right-0"
      >
        <svg 
          viewBox="0 0 1440 320" 
          preserveAspectRatio="none" 
          className="w-full h-40 md:h-56"
        >
          <defs>
            <linearGradient id="mountainGradient2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#222222" />
              <stop offset="100%" stopColor="#0a0a0a" />
            </linearGradient>
          </defs>
          <path 
            fill="url(#mountainGradient2)"
            d="M0,320 L0,280 Q300,200 500,240 T900,200 T1300,260 T1440,240 L1440,320 Z"
          />
        </svg>
      </motion.div>

      {/* Temple/Pagoda silhouettes - Layer 3 */}
      <motion.div 
        style={{ y: templeY }}
        className="absolute bottom-0 left-0 right-0"
      >
        <svg 
          viewBox="0 0 1440 320" 
          preserveAspectRatio="none" 
          className="w-full h-32 md:h-44"
        >
          {/* Pagoda 1 - Left */}
          <g transform="translate(100, 0)">
            <path fill="#0f0f0f" d="M20,320 L20,280 L10,280 L25,240 L40,280 L30,280 L30,320 Z" />
            <path fill="#141414" d="M15,280 L15,260 L8,260 L25,220 L42,260 L35,260 L35,280 Z" />
            <path fill="#181818" d="M12,260 L12,245 L6,245 L25,205 L44,245 L38,245 L38,260 Z" />
            <path fill="#1c1c1c" d="M10,245 L10,230 L5,230 L25,190 L45,230 L40,230 L40,245 Z" />
          </g>
          
          {/* Pagoda 2 - Center Left */}
          <g transform="translate(400, 10)">
            <path fill="#0f0f0f" d="M25,320 L25,260 L15,260 L35,200 L55,260 L45,260 L45,320 Z" />
            <path fill="#141414" d="M20,260 L20,235 L12,235 L35,175 L58,235 L50,235 L50,260 Z" />
            <path fill="#181818" d="M18,235 L18,215 L10,215 L35,155 L60,215 L52,215 L52,235 Z" />
          </g>
          
          {/* Pagoda 3 - Center */}
          <g transform="translate(650, 5)">
            <path fill="#0f0f0f" d="M30,320 L30,250 L18,250 L42,170 L66,250 L54,250 L54,320 Z" />
            <path fill="#141414" d="M24,250 L24,220 L14,220 L42,140 L70,220 L60,220 L60,250 Z" />
            <path fill="#181818" d="M20,220 L20,195 L12,195 L42,115 L72,195 L64,195 L64,220 Z" />
            <path fill="#1c1c1c" d="M18,195 L18,175 L10,175 L42,100 L74,175 L66,175 L66,195 Z" />
          </g>
          
          {/* Pagoda 4 - Center Right */}
          <g transform="translate(950, 15)">
            <path fill="#0f0f0f" d="M20,320 L20,275 L12,275 L30,225 L48,275 L40,275 L40,320 Z" />
            <path fill="#141414" d="M15,275 L15,255 L9,255 L30,205 L51,255 L45,255 L45,275 Z" />
            <path fill="#181818" d="M12,255 L12,238 L6,238 L30,188 L54,238 L48,238 L48,255 Z" />
          </g>
          
          {/* Pagoda 5 - Right */}
          <g transform="translate(1200, 8)">
            <path fill="#0f0f0f" d="M22,320 L22,265 L14,265 L32,215 L50,265 L42,265 L42,320 Z" />
            <path fill="#141414" d="M17,265 L17,245 L11,245 L32,195 L53,245 L47,245 L47,265 Z" />
            <path fill="#181818" d="M14,245 L14,228 L8,228 L32,178 L56,228 L50,228 L50,245 Z" />
          </g>
        </svg>
      </motion.div>

      {/* Foreground ground */}
      <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-ink-black to-transparent" />

      {/* Floating ink particles */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -150],
            x: [0, Math.sin(i) * 50],
            opacity: [0, 0.4, 0],
            scale: [0, 1.5, 0]
          }}
          transition={{
            duration: 12 + i * 2,
            repeat: Infinity,
            delay: i * 0.8,
            ease: 'easeOut'
          }}
          className="absolute w-0.5 h-0.5 bg-gray-500/30 rounded-full"
          style={{
            left: `${5 + i * 6}%`,
            bottom: '20%'
          }}
        />
      ))}

      {/* Ink texture overlay */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg className="w-full h-full">
          <defs>
            <pattern id="ink-texture" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="15" cy="15" r="1" fill="#fff" />
              <circle cx="45" cy="45" r="1" fill="#fff" />
              <circle cx="30" cy="10" r="0.5" fill="#fff" />
              <circle cx="10" cy="40" r="0.5" fill="#fff" />
              <circle cx="50" cy="25" r="0.5" fill="#fff" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ink-texture)" />
        </svg>
      </div>

      {/* Vignette effect */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent to-ink-black/50" 
           style={{
             background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.4) 100%)'
           }}
      />
    </div>
  )
}

