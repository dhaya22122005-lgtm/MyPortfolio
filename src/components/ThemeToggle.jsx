import React from 'react'
import { motion } from 'framer-motion'

export default function ThemeToggle({ isDark, toggle }) {
  return (
    <motion.button
      onClick={toggle}
      className="theme-toggle w-14 h-14 rounded-full bg-ink-charcoal border border-ink-gray flex items-center justify-center overflow-hidden"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2 }}
    >
      <motion.div
        animate={{ rotate: isDark ? 0 : 180 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        className="relative w-10 h-10"
      >
        {/* Yin-Yang Symbol */}
        <svg viewBox="0 0 40 40" className="w-full h-full">
          {/* Background circle */}
          <circle cx="20" cy="20" r="18" fill="none" stroke={isDark ? "#c41e3a" : "#1a1a1a"} strokeWidth="1.5" />
          
          {/* Yin (dark side) */}
          <path
            d="M20 2 A18 18 0 0 1 20 38 A9 9 0 0 0 20 20 A9 9 0 0 1 20 2"
            fill={isDark ? "#1a1a1a" : "#faf8f5"}
          />
          
          {/* Yang (light side) */}
          <path
            d="M20 38 A18 18 0 0 1 20 2 A9 9 0 0 0 20 20 A9 9 0 0 1 20 38"
            fill={isDark ? "#c41e3a" : "#1a1a1a"}
          />
          
          {/* Top dot (yin center) */}
          <circle cx="20" cy="11" r="3" fill={isDark ? "#c41e3a" : "#faf8f5"} />
          
          {/* Bottom dot (yang center) */}
          <circle cx="20" cy="29" r="3" fill={isDark ? "#1a1a1a" : "#faf8f5"} />
        </svg>
        
        {/* Ink spread effect on click */}
        <motion.div
          className="absolute inset-0 rounded-full bg-seal-red"
          initial={{ scale: 0, opacity: 0.8 }}
          whileTap={{ scale: 2, opacity: 0 }}
          transition={{ duration: 0.4 }}
        />
      </motion.div>
    </motion.button>
  )
}

