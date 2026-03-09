import React from 'react'
import { motion } from 'framer-motion'

export default function InkDivider() {
  return (
    <div className="relative py-8 flex items-center justify-center">
      {/* Left brush stroke */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex-1 h-px bg-gradient-to-r from-transparent via-seal-red to-transparent opacity-50"
      />
      
      {/* Center seal/stamp */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mx-4 relative"
      >
        <svg viewBox="0 0 40 40" className="w-10 h-10">
          {/* Outer decorative circle */}
          <circle
            cx="20"
            cy="20"
            r="18"
            fill="none"
            stroke="#c41e3a"
            strokeWidth="1"
            opacity="0.6"
          />
          {/* Inner seal character area */}
          <rect
            x="8"
            y="8"
            width="24"
            height="24"
            fill="#c41e3a"
            opacity="0.8"
            rx="2"
          />
          {/* Brush stroke effect */}
          <path
            d="M12 20 L28 20 M20 12 L20 28"
            stroke="#faf8f5"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.9"
          />
        </svg>
      </motion.div>
      
      {/* Right brush stroke */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex-1 h-px bg-gradient-to-r from-transparent via-seal-red to-transparent opacity-50"
      />
    </div>
  )
}

