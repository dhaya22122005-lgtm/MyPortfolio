import React, { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FaGithub, FaArrowRight } from 'react-icons/fa'
import scrollToId from '../utils/scrollToId'
import profileImg from '../assets/profile.jpg'

function useTyping(texts, speed = 50, pause = 1500) {
  const [displayText, setDisplayText] = useState('')
  const [textIndex, setTextIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentText = texts[textIndex % texts.length]
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentText.slice(0, displayText.length + 1))
        if (displayText === currentText) {
          setTimeout(() => setIsDeleting(true), pause)
        }
      } else {
        setDisplayText(currentText.slice(0, displayText.length - 1))
        if (displayText === '') {
          setIsDeleting(false)
          setTextIndex(prev => prev + 1)
        }
      }
    }, isDeleting ? speed / 2 : speed)
    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, textIndex, texts, speed, pause])

  return displayText
}

export default function Hero() {
  const containerRef = useRef(null)
  const circleRef = useRef(null)
  const { scrollYProgress } = useScroll()
  
  const y = useTransform(scrollYProgress, [0, 0.3], [0, -30])
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0])

  const typingTexts = [
    "Building secure and scalable web applications",
    "Clean architecture and powerful backend systems"
  ]
  const typedText = useTyping(typingTexts)

  useEffect(() => {
    if (circleRef.current) {
      circleRef.current.style.strokeDashoffset = '0'
    }
  }, [])

  return (
    <div ref={containerRef} className="w-full py-12 relative">
      {/* Silhouette martial arts background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], [0, 50]) }}
          className="absolute right-0 bottom-0 w-full h-full opacity-5"
        >
          <svg viewBox="0 0 400 600" preserveAspectRatio="xMidYMax meet" className="w-full h-full object-cover">
            <defs>
              <linearGradient id="silhouetteGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1a1a1a" />
                <stop offset="100%" stopColor="#000000" />
              </linearGradient>
            </defs>
            <path 
              fill="url(#silhouetteGradient)"
              d="M200,50 
                 C180,50 170,70 170,90 
                 C170,100 175,110 180,115
                 L160,120 
                 C140,125 130,140 135,160
                 L145,180 
                 C130,185 115,200 120,220
                 L140,230
                 C135,250 140,270 150,280
                 L140,350
                 C135,380 140,400 150,410
                 L145,480
                 C140,510 145,530 160,540
                 L165,580
                 C170,590 180,595 190,595
                 L195,540
                 C200,530 205,520 210,510
                 L215,540
                 L220,595
                 C230,595 240,590 245,580
                 L250,540
                 C265,530 270,510 265,480
                 L260,410
                 C270,400 275,380 270,350
                 L260,280
                 C270,270 275,250 270,230
                 L290,220
                 C295,200 280,185 265,180
                 L275,160
                 C280,140 270,125 250,120
                 L230,115
                 C235,110 240,100 240,90
                 C240,70 230,50 200,50
                 Z"
            />
          </svg>
        </motion.div>
      </div>

      <motion.div style={{ y, opacity }} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold leading-tight"
          >
            <span className="text-paper-white">Dhayanandh</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-4 text-xl sm:text-2xl text-gray-400 font-light"
          >
            Full Stack Developer
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-2 flex items-center gap-3 text-lg text-gray-500"
          >
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-seal-red rounded-full"></span>
              React
            </span>
            <span className="text-gray-700">•</span>
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-seal-red rounded-full"></span>
              Spring Boot
            </span>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="mt-6 h-8"
          >
            <span className="text-lg text-gray-300">
              {typedText}
              <span className="inline-block w-0.5 h-5 bg-seal-red ml-1 animate-pulse"></span>
            </span>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToId('battles')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-seal-red hover:bg-red-800 text-white font-semibold rounded transition-all duration-200"
            >
              View Projects
              <FaArrowRight className="text-sm" />
            </motion.button>
            <motion.a 
              whileHover={{ scale: 1.05, borderColor: '#b91c1c' }}
              whileTap={{ scale: 0.95 }}
              href="https://github.com/dhaya22122005-lgtm"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-gray-700 hover:border-seal-red text-gray-300 font-semibold rounded transition-all duration-200"
            >
              <FaGithub className="text-lg" />
              GitHub
            </motion.a>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToId('contact')}
              className="inline-flex items-center gap-2 px-6 py-3 border border-gray-700 hover:border-seal-red text-gray-300 font-semibold rounded transition-all duration-200"
            >
              Contact
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex justify-center lg:justify-end"
        >
          <div className="relative">
            {/* Ink circle behind profile */}
            <motion.div
              animate={{ 
                rotate: 360,
              }}
              transition={{ 
                duration: 60, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              className="absolute inset-0 w-64 h-64 sm:w-80 sm:h-80"
            >
              <svg viewBox="0 0 200 200" className="w-full h-full">
                <defs>
                  <linearGradient id="inkCircleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#b91c1c" stopOpacity="0.3" />
                    <stop offset="50%" stopColor="#b91c1c" stopOpacity="0.1" />
                    <stop offset="100%" stopColor="#1a1a1a" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <circle
                  cx="100"
                  cy="100"
                  r="90"
                  fill="none"
                  stroke="url(#inkCircleGrad)"
                  strokeWidth="2"
                  strokeDasharray="10 5"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="70"
                  fill="none"
                  stroke="#b91c1c"
                  strokeWidth="1"
                  opacity="0.3"
                />
              </svg>
            </motion.div>
            
            {/* Static ink circle */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 400">
              <circle
                ref={circleRef}
                cx="200"
                cy="200"
                r="160"
                fill="none"
                stroke="#b91c1c"
                strokeWidth="3"
                strokeDasharray="1000"
                strokeDashoffset="0"
                className="opacity-80"
              />
              <circle
                cx="200"
                cy="200"
                r="155"
                fill="none"
                stroke="rgba(181, 28, 28, 0.2)"
                strokeWidth="8"
                strokeDasharray="50 30"
              />
            </svg>
            
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-2 border-seal-red/50 shadow-2xl"
            >
              <img 
                src={profileImg} 
                alt="Dhayanandh" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-black/30 to-transparent" />
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="mt-16 text-center relative z-10"
      >
        <p className="text-gray-600 text-sm tracking-[0.3em] uppercase">
          Scroll to explore
        </p>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="mt-4"
        >
          <div className="w-6 h-10 border-2 border-gray-700 rounded-full mx-auto flex justify-center pt-2">
            <div className="w-1 h-3 bg-seal-red rounded-full"></div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

