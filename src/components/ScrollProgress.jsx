import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function ScrollProgress() {
  const containerRef = useRef(null)
  const symbolRef = useRef(null)
  const lineRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Shaolin symbol rotation based on scroll
      gsap.to(symbolRef.current, {
        rotation: 360,
        scrollTrigger: {
          trigger: 'body',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
        }
      })

      // Progress line
      gsap.fromTo(lineRef.current, 
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: 'body',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1,
          }
        }
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <div 
      ref={containerRef}
      className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-center gap-4"
    >
      {/* Progress Line */}
      <div className="h-32 w-0.5 bg-ink-gray rounded-full overflow-hidden">
        <div 
          ref={lineRef}
          className="w-full h-full bg-seal-red origin-left scale-x-0"
        />
      </div>

      {/* Shaolin Symbol */}
      <div 
        ref={symbolRef}
        className="w-10 h-10 relative"
      >
        <svg viewBox="0 0 40 40" className="w-full h-full">
          {/* Outer circle */}
          <circle cx="20" cy="20" r="18" fill="none" stroke="#c41e3a" strokeWidth="1.5" />
          
          {/* Yin-Yang S-curve */}
          <path
            d="M20 2 A18 18 0 0 1 20 38 A9 9 0 0 0 20 20 A9 9 0 0 1 20 2"
            fill="#c41e3a"
          />
          <path
            d="M20 38 A18 18 0 0 1 20 2 A9 9 0 0 0 20 20 A9 9 0 0 1 20 38"
            fill="#1a1a1a"
          />
          
          {/* Center dots */}
          <circle cx="20" cy="11" r="3" fill="#1a1a1a" />
          <circle cx="20" cy="29" r="3" fill="#c41e3a" />
        </svg>
      </div>

      {/* Progress indicator */}
      <div className="h-32 w-0.5 bg-ink-gray rounded-full overflow-hidden">
        <div 
          className="w-full h-full bg-seal-red origin-top"
          style={{ 
            transformOrigin: 'top',
            animation: 'pulse 2s ease-in-out infinite'
          }}
        />
      </div>
    </div>
  )
}

